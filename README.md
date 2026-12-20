# OMAR — web editorial de storytelling

Next.js 16 (App Router) · React 19 · Tailwind CSS 3 · TypeScript · Lenis (scroll suave).
Sitio estático (SSG): sin base de datos, sin cookies, sin formularios, sin scripts de terceros.

## Instalación

```bash
npm install
cp .env.example .env.local      # y escribe la URL pública definitiva
npm run dev                     # http://localhost:3000
```

## Publicación

```bash
npm run build && npm start      # servidor Node
```

- **Vercel / Netlify / Cloudflare Pages**: importa el repositorio; define `NEXT_PUBLIC_SITE_URL`. Sin más configuración.
- **Hosting estático propio**: añade `output: "export"` en `next.config.mjs` (y `images: { unoptimized: true }`), ejecuta `npm run build` y sube la carpeta `out/`.

## Antes de publicar (checklist)

1. **Fotos reales de Omar** → copia los archivos a `public/img/omar/` y escribe la ruta en `src` de cada slot en `lib/images.ts` (`hero`, `intro-omar`, `story-1`, `story-2`, `statement`, `closing`). Sin `src` se ve un marcador identificado. Usa fotos propias o con permiso expreso de su autor; si hay autoría que acreditar, rellena `credit` (sale en el pie).
2. **Imágenes complementarias** (`intro-context`, `ctx-1..3`) → descárgalas de Pixabay tú mismo, comprueba su licencia y regístrala en `credit`. No se han incluido porque no se pudieron verificar desde el entorno de desarrollo.
3. **Textos propios de Omar** → si quiere escribir su presentación, añádela en `components/sections/Intro.tsx`.
4. **Contacto** → `lib/site.ts`, campo `contact` (déjalo en `null` hasta tener datos y autorización).
5. **Páginas legales** → `/privacidad` y `/aviso-legal` son plantillas con aviso "texto pendiente": redáctalas (RGPD/LSSI-CE) y retira el aviso. Están en `noindex`.
6. **Titular de derechos** → `lib/site.ts`, campo `copyright.holder`.
7. **Consentimiento** → confirma que Omar (y su familia, si se les menciona) autoriza la publicación y el nivel de detalle sobre salud y vivienda.

## Contenido y fuentes

Todo el contenido factual está en `lib/content.ts` y procede de las seis publicaciones de `press` (enlaces comprobados el 19-12-2026). Cada afirmación lleva etiqueta: *hecho documentado*, *testimonio*, *versión de la administración* o *posición institucional*. Para actualizar la web, añade la nueva pieza a `press`, enlázala desde el bloque correspondiente y cambia `site.verifiedOn`.

## Estructura

```
app/            layout, página, SEO (robots, sitemap, Open Graph), páginas legales
components/     Header, Photo, Reveal, Parallax, ShareButton, Tag, SmoothScroll
components/sections/   Hero, Intro, Story, Context, Statement, Press, Message, CallToAction, Footer
lib/            site.ts (config) · content.ts (contenido) · images.ts (mapa de imágenes)
```

## Accesibilidad y rendimiento

Movimiento reducido respetado (sin Lenis, parallax ni animaciones), enlace "Saltar al contenido", menú con foco y Esc, contraste AA en texto, enlaces externos con aviso para lectores de pantalla, tipografías autoalojadas (sin peticiones a Google Fonts), páginas totalmente estáticas.
