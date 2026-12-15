// Utilidades de fecha en hora local (nunca UTC: un `toISOString()` a las 00:30
// en Madrid devuelve el día anterior).

const pad = (n) => String(n).padStart(2, "0");

/** Fecha de hoy como YYYY-MM-DD en la zona horaria del navegador. */
export function hoyISO() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Suma días a una fecha ISO (YYYY-MM-DD) sin pasar por UTC. */
export function sumarDias(iso, dias) {
  const [y, m, d] = iso.split("-").map(Number);
  const fecha = new Date(y, m - 1, d + dias, 12);
  return `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())}`;
}

/** `new Date` local a mediodía: evita sustos con cambios de hora. */
export function aFechaLocal(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
}

/** "lun 16 dic" */
export function diaCorto(iso) {
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(aFechaLocal(iso));
}

/** "miércoles, 16 de diciembre" */
export function diaLargo(iso) {
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(aFechaLocal(iso));
}

/** "16/12/2026 a las 10:30" a partir de "2026-12-16T10:30". */
export function fechaHoraLarga(isoDateTime) {
  const [fecha, hora] = isoDateTime.split("T");
  return `${diaLargo(fecha)} a las ${hora}`;
}

/**
 * Próximos días para los atajos del calendario.
 * Oculta los domingos, que la barbería cierra por defecto.
 */
export function proximosDias(cantidad = 10) {
  const hoy = hoyISO();
  const dias = [];
  for (let i = 0; dias.length < cantidad && i < cantidad + 7; i += 1) {
    const iso = sumarDias(hoy, i);
    if (aFechaLocal(iso).getDay() !== 0) dias.push(iso);
  }
  return dias;
}

/** Duración legible: 30 → "30 min"; 90 → "1 h 30 min". */
export function duracionLegible(minutos) {
  if (!minutos) return "";
  if (minutos < 60) return `${minutos} min`;
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}
