// Inyecta el HTML renderizado en el index de producción.
// Se ejecuta después de `vite build` y `vite build --ssr`.
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DIST = path.resolve("dist");
const SSR = path.resolve("dist-ssr/entry-server.js");
const MARCADOR = '<div id="root"></div>';

const { render } = await import(pathToFileURL(SSR).href);
const html = await fs.readFile(path.join(DIST, "index.html"), "utf8");

if (!html.includes(MARCADOR)) {
  throw new Error(
    `No se encontró el marcador ${MARCADOR} en dist/index.html. ¿Ha cambiado index.html?`,
  );
}

const appHtml = render();
const salida = html.replace(MARCADOR, `<div id="root">${appHtml}</div>`);

await fs.writeFile(path.join(DIST, "index.html"), salida, "utf8");

const kb = Math.round(Buffer.byteLength(appHtml) / 1024);
console.log(`Prerender OK: ${kb} kB de HTML con contenido (${appHtml.length} caracteres).`);
