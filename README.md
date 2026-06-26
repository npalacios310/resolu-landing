# Resolu — Landing

Landing page inmersiva para **Resolu**, plataforma de agentes IA conversacionales que captan, califican, agendan y cierran ventas por WhatsApp e Instagram.

> ⚠️ Todos los datos mostrados (leads, citas, conversaciones, montos) son **ejemplos ficticios** con fines de demostración.

## ✨ Highlights

- **Diseño "B Inmersiva"** — estética glassmorphism con gradiente indigo→violeta, **modo claro/oscuro** (oscuro por defecto, persistente, sin flash).
- **Scrollytelling** — set-pieces pineados dirigidos por scroll:
  - **Embudo en vivo** — una tarjeta de lead viaja `Nuevo → Interesado → Conversando → Ganado`.
  - **Una conversación → todo el negocio** — un chat fluye anuncio → DM → cotiza/paga → postventa → agenda, con un hilo SVG que se dibuja al scrollear (anime.js).
  - **La agenda se llena sola** — un calendario semanal se llena de citas confirmadas mientras un reloj avanza de noche a día.
- **Accesible y rápido** — prerender estático, contraste AA, `prefers-reduced-motion` con fallbacks estáticos, responsive 360/768/1280.
- **SEO** — metadata + Open Graph/Twitter image generada, `robots.txt`, `sitemap.xml`, `manifest.webmanifest` y JSON-LD (Organization, WebSite, SoftwareApplication, FAQPage).

## 🧱 Stack

- [Next.js 16](https://nextjs.org) (App Router) · React 19 · TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) (framer) + [anime.js](https://animejs.com) para las animaciones de scroll
- [lucide-react](https://lucide.dev) para iconografía

## 🚀 Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # build de producción (estático)
npm run start      # sirve el build
```

## 📁 Estructura

```
app/                 layout, page, rutas SEO (robots/sitemap/manifest/og)
components/          primitivos UI, ThemeToggle, Reveal, CountUp, ParallaxGlow
components/sections/ Nav, Hero, Embudo, ConversationFlow, AgendaFill, Pricing, Faq, ...
lib/content.ts       toda la copy/contenido (fuente única)
scripts/shot.mjs     screenshots responsivos (Playwright)
```
