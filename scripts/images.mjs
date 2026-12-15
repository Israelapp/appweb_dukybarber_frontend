// Optimiza las fotos originales (assets-src) a WebP responsive + genera OG/favicons.
// Uso: node scripts/images.mjs
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets-src";
const OUT = "public/img";

const VARIANTES = {
  hero: { src: "interior-4.jpg", widths: [600, 900, 1200] },

  "galeria-1": { src: "interior-1.jpg", widths: [520, 960] },
  "galeria-2": { src: "interior-2.jpg", widths: [520, 960] },
  "galeria-3": { src: "interior-3.jpg", widths: [520, 960] },
  "galeria-4": { src: "fade-2.jpg", widths: [520, 960] },
  "galeria-5": { src: "fade-3.jpg", widths: [520, 736] },
  "galeria-6": { src: "fade-4.jpg", widths: [520, 960] },

  "servicio-fade": { src: "fade-1.jpg", widths: [480, 680] },
  "servicio-clasico": { src: "clasico-1.jpg", widths: [480, 680] },
  "servicio-barba": { src: "barba-1.jpg", widths: [480, 680] },
  "servicio-completo": { src: "barba-2.jpg", widths: [480, 680] },

  logo: { src: "logo_duky.jpg", widths: [96, 192, 384] },
};

const manifest = {};

// Limpia variantes antiguas para no dejar archivos huérfanos en public/img.
await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });

for (const [nombre, cfg] of Object.entries(VARIANTES)) {
  const input = path.join(SRC, cfg.src);
  const image = sharp(input, { failOn: "none" }).rotate();

  const { width, height } = await image.metadata();
  manifest[nombre] = { width, height, widths: [] };

  for (const w of cfg.widths) {
    if (width && width < w && cfg.widths.indexOf(w) > 0) continue;

    const destino = path.join(OUT, `${nombre}-${w}.webp`);
    const info = await image
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(destino);

    manifest[nombre].widths.push(w);
    const kb = Math.round((await fs.stat(destino)).size / 1024);
    console.log(`${destino}  ${info.width}x${info.height}  ${kb} kB`);
  }
}

// ── Open Graph 1200x630 ──────────────────────────────────────────────────────
const ogSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sombra" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0E0E0E" stop-opacity="0.35"/>
      <stop offset="55%" stop-color="#0E0E0E" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#0E0E0E" stop-opacity="0.97"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#sombra)"/>
  <text x="70" y="250" font-family="Arial Black, Arial, sans-serif" font-size="118" font-weight="900" fill="#F0EDE6" letter-spacing="2">DUKY</text>
  <text x="70" y="360" font-family="Arial Black, Arial, sans-serif" font-size="118" font-weight="900" fill="#C9A84C" letter-spacing="2">BARBER</text>
  <text x="74" y="430" font-family="Arial, sans-serif" font-size="30" fill="#F0EDE6" opacity="0.9">Barbería profesional · Peñafiel</text>
  <text x="74" y="500" font-family="Arial, sans-serif" font-size="26" fill="#C9A84C">Reserva tu cita online · dukybarber.es</text>
</svg>`;

await sharp(path.join(SRC, "interior-4.jpg"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .composite([{ input: Buffer.from(ogSvg) }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile("public/og.jpg");

// ── Favicon / apple-touch-icon ───────────────────────────────────────────────
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0E0E0E"/>
  <rect x="2.5" y="2.5" width="59" height="59" rx="12" fill="none" stroke="#C9A84C" stroke-width="1.5"/>
  <text x="32" y="45" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="34" font-weight="700" fill="#C9A84C">D</text>
</svg>`;

await fs.writeFile("public/favicon.svg", faviconSvg);
for (const size of [32, 180]) {
  const file = size === 180 ? "public/apple-touch-icon.png" : "public/favicon-32.png";
  await sharp(Buffer.from(faviconSvg)).resize(size, size).png().toFile(file);
  console.log(`${file} ${size}x${size}`);
}

await fs.writeFile("src/data/images.json", JSON.stringify(manifest, null, 2));
console.log("src/data/images.json actualizado");
