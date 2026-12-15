// Cliente HTTP con timeout, reintentos y mensajes de error en castellano.
// En producción se usa /api (rewrite de Vercel) -> sin CORS y más rápido.

const BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, { status = 0, payload = null } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

const dormir = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(path, { method = "GET", body, timeout = 15000, retries = 1 } = {}) {
  const url = `${BASE}${path}`;
  let ultimoError = null;

  for (let intento = 0; intento <= retries; intento += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    try {
      const res = await fetch(url, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      const texto = await res.text();
      let data = null;
      try {
        data = texto ? JSON.parse(texto) : null;
      } catch {
        data = texto;
      }

      if (!res.ok) {
        const mensaje =
          data?.error ||
          (data?.errores && Object.values(data.errores)[0]) ||
          "No se ha podido completar la operación.";

        // 4xx son errores del usuario: no se reintentan.
        if (res.status < 500) {
          throw new ApiError(mensaje, { status: res.status, payload: data });
        }
        ultimoError = new ApiError(mensaje, { status: res.status, payload: data });
      } else {
        return data;
      }
    } catch (error) {
      if (error instanceof ApiError) throw error;
      ultimoError =
        error.name === "AbortError"
          ? new ApiError("El servidor está tardando en responder.")
          : new ApiError("No se ha podido conectar con el servidor.");
    } finally {
      clearTimeout(timer);
    }

    if (intento < retries) await dormir(700 * 2 ** intento);
  }

  throw ultimoError ?? new ApiError("Error desconocido.");
}

export const getConfig = () => request("/config", { timeout: 20000, retries: 1 });

export const getSlots = (fecha, servicio) => {
  const params = new URLSearchParams({ fecha });
  if (servicio) params.set("servicio", servicio);
  return request(`/slots?${params}`, { timeout: 20000, retries: 1 });
};

export const getHealth = () => request("/health", { timeout: 20000, retries: 0 });

export function crearReserva(payload) {
  // El backend en Render puede tardar en despertar: damos margen y reintentamos.
  return request("/reservas", { method: "POST", body: payload, timeout: 45000, retries: 1 });
}

/** Despierta el backend en segundo plano (Render free duerme por inactividad). */
export function warmup() {
  if (typeof window === "undefined") return;
  fetch(`${BASE}/health`, { cache: "no-store", keepalive: true }).catch(() => {});
}
