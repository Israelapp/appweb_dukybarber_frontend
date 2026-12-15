# Duky Barber · Web pública

Web de la barbería **Duky Barber** (Peñafiel): presentación de servicios, galería y
reserva de cita online en tres pasos contra la API de Flask del repositorio
[`appweb_dukybarber_backend`](https://github.com/Israelapp/appweb_dukybarber_backend).

- **React 19 + Vite 8** (JavaScript, sin framework CSS).
- **CSS Modules** con un sistema de diseño propio (negro + dorado).
- **Prerender SSR en build**: el HTML sale ya renderizado para SEO y primera pintura.
- **Sin librerías de UI, fuentes ni iconos externos**: todo se sirve desde el dominio.

## Qué incluye

| Sección | Contenido |
| --- | --- |
| Portada | Foto del local, claim, CTAs, horario, dirección y prueba social (opcional). |
| Ventajas | Cuatro razones para reservar online. |
| Servicios | Precio, duración, filtros por categoría y botón que preselecciona el servicio en la reserva. |
| Galería | Mosaico de fotos con lightbox accesible (teclado + Escape). |
| Cómo funciona | Tres pasos + cita de marca. |
| Reserva | Asistente de 3 pasos: servicio → fecha/hora → datos. Huecos reales por duración, honeypot antispam, errores de campo, 409 al ocuparse el hueco y descarga `.ics`. |
| Contacto | Datos, mapa sin API key, redes y FAQ desplegable. |
| Pie | Navegación, servicios, contacto y política de privacidad desplegable. |

Extras: barra CTA fija en móvil, menú móvil con foco bloqueado, `prefers-reduced-motion`,
saltar al contenido, `sitemap.xml`, `robots.txt`, Open Graph, JSON-LD de `HairSalon`
con catálogo de precios y acción `ReserveAction`.

## Requisitos

- Node.js 20 o superior (desarrollado con Node 22+; Vite 8 pide Node moderno).
- Backend en marcha en `http://127.0.0.1:5000` para probar la reserva en local.

## Puesta en marcha

```bash
npm ci
copy .env.example .env.local   # opcional
npm run dev
```

Vite sirve en `http://localhost:5173` y hace proxy de `/api` al backend local
(ver `vite.config.js`), así no hay CORS ni configuración extra.

`.env.local`:

```env
# Déjalo vacío para usar /api (proxy en local y rewrite en Vercel)
VITE_API_URL=
# O apunta directamente al backend:
# VITE_API_URL=http://127.0.0.1:5000/api
```

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con proxy `/api`. |
| `npm run build` | Build de cliente + SSR y **prerender** inyectado en `dist/index.html`. |
| `npm run build:client` | Solo build de cliente (sin prerender). |
| `npm run images` | Regenera `public/img`, `images.json`, `og.jpg` y favicons desde `assets-src/`. |
| `npm run preview` | Sirve `dist/` en local (también proxya `/api`). |
| `npm run lint` | Oxlint sobre `src` y `scripts`. |

## Imágenes

Las fotos originales están en `assets-src/` y **no** se sirven tal cual. El script
`scripts/images.mjs` genera variantes WebP responsive y un manifiesto con las
dimensiones reales:

```bash
npm run images
npm run build
```

- Para cambiar una foto, sustituye el archivo en `assets-src/` manteniendo el
  nombre (o edita `VARIANTES` en el script) y vuelve a ejecutar el comando.
- `src/data/images.json` es generado: no lo edites a mano.
- Las imágenes actuales son **placeholders** de Pinterest. Sustitúyelas por fotos
  reales de la barbería antes de publicar (mismo encuadre y proporción).
- El hero precarga `hero-1200.webp`; si cambias los anchos, actualiza también el
  `<link rel="preload">` de `index.html`.

## Contenido editable

- `src/data/site.js`: nombre, claim, dirección, teléfono, email, horario, redes,
  coordenadas y enlace de reseñas de Google (`GOOGLE_REVIEWS`).
- `src/data/servicios.js`: catálogo de la web (título, descripción, precio,
  duración, imagen, etiqueta y categoría).
- `index.html`: metadatos, Open Graph, JSON-LD y favicons.
- `public/robots.txt`, `public/sitemap.xml`.

> **Importante:** los `id` de servicio (`fade`, `clasico`, `barba`, `completo`) y sus
> duraciones deben coincidir con `backend/services/catalogo.py`. Si añades un
> servicio, actualízalo en los dos sitios.

## Deploy en Vercel

1. Importa el repositorio y usa la configuración detectada (`npm run build`, salida `dist`).
2. No hace falta definir variables de entorno: con `VITE_API_URL` vacío el navegador
   llama a `/api`, y `vercel.json` reescribe a Render:
   `https://appweb-dukybarber-backend.onrender.com/api/*`.
3. Comprueba que el backend tiene ese dominio permitido en `ALLOWED_ORIGINS`.

`vercel.json` también añade cabeceras de seguridad y caché inmutable para
`/assets`, `/img` y `/fonts`.

## Rendimiento y estabilidad

- JS ≈ 76 kB gzip, CSS ≈ 10 kB gzip (medido en el build de referencia).
- Imágenes WebP con `srcset`/`sizes`, `loading="lazy"` fuera del hero y
  `fetchpriority="high"` en la foto principal.
- Fuentes Bebas Neue y DM Sans self-hosted (woff2, `font-display: swap`).
- El backend gratuito de Render duerme: `warmup()` despierta `/health` al cargar y
  la reserva tiene timeout de 45 s con reintento.
- Si el hueco se ocupa entre la consulta y el envío, la API responde `409` y la UI
  vuelve al paso de fecha recargando disponibilidad.

## Accesibilidad

Navegación por teclado, `aria-current` en el menú, foco al cambiar de paso,
mensajes de error asociados con `aria-describedby`, lightbox con `Escape`,
contraste alto y respeto a `prefers-reduced-motion`.

## Estructura

```text
frontend/
├─ assets-src/            # fotos originales (entrada del pipeline)
├─ public/                # estáticos: img, fonts, favicons, og, robots, sitemap
├─ scripts/
│  ├─ images.mjs          # sharp: WebP responsive, OG, favicons, manifiesto
│  └─ prerender.mjs       # inyecta el HTML SSR en dist/index.html
├─ src/
│  ├─ components/         # Navbar, Hero, Servicios, Galeria, Proceso, Reserva…
│  ├─ data/               # site.js, servicios.js, images.json
│  ├─ lib/                # api.js, fechas.js, ics.js, booking.js
│  ├─ styles/fonts.css
│  ├─ entry-server.jsx    # renderToString para el prerender
│  └─ main.jsx            # hydrateRoot si hay HTML prerenderizado
├─ index.html
├─ vercel.json
└─ vite.config.js
```

## Contacto

Desarrollado por [Israel De Oca](https://github.com/Israelapp).
