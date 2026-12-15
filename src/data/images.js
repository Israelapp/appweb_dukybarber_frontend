import manifest from "./images.json";

/** URL de la versión más grande disponible. */
export function img(nombre) {
  const entry = manifest[nombre];
  if (!entry) throw new Error(`Imagen desconocida: ${nombre}`);
  return `/img/${nombre}-${entry.widths.at(-1)}.webp`;
}

/** srcset con todos los anchos generados. */
export function srcSet(nombre) {
  const entry = manifest[nombre];
  if (!entry) throw new Error(`Imagen desconocida: ${nombre}`);
  return entry.widths.map((w) => `/img/${nombre}-${w}.webp ${w}w`).join(", ");
}

/** Dimensiones originales (para width/height y evitar saltos de layout). */
export function dims(nombre) {
  const entry = manifest[nombre];
  if (!entry) throw new Error(`Imagen desconocida: ${nombre}`);
  return { width: entry.width, height: entry.height };
}
