# WinScroll — website

Marketing site for **WinScroll**, the Windows tray app that gives the mouse
wheel Mac-like inertial scrolling.

Built with **Vite 5, React 18, Tailwind CSS 3, motion, GSAP 3, lucide-react**
and a set of vendored **ReactBits** components (DotGrid, RotatingText, CountUp,
Magnet, ScrollVelocity, ScrollReveal). It static-builds to plain HTML, so it
can be hosted anywhere.

The download CTA is configured in `src/lib/site.js`. Point it at the hosted
installer or the app's latest GitHub release.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:5038> (Vite picks the next free port if 5038 is busy).

## Build

```bash
npm run build
```

The static site is written to `dist/`. Preview it with:

```bash
npm run preview
```

## Deploy

Upload the `dist/` folder to any static host — Netlify, Cloudflare Pages,
Vercel, S3, nginx, GitHub Pages, etc. No Node runtime is required at runtime.

If the site lives at a different domain, set `VITE_SITE_URL` before building so
canonical URLs, Open Graph metadata and the sitemap use the right origin:

```bash
VITE_SITE_URL=https://your-domain.com npm run build
```

## Where things live

```
index.html            metadata, Open Graph, JSON-LD injection, Vite HTML env placeholders
vite.config.js        Vite dev port 5038, preview port 4173, SEO/sitemap/robots assets
tailwind.config.js    Tailwind 3 theme tokens and animations
postcss.config.js     Tailwind + Autoprefixer
src/main.jsx          React 18 entry point
src/App.jsx           page composition
src/index.css         design tokens, animations, component styles
src/components/       Hero, TrustMarquee, ScrollLab, Features, Statement,
                      SettingsShowcase, Pricing, Install, FAQ, Footer,
                      ScrollProgress, SmoothScroll, Navbar
src/components/ui/    SettingsWindow, Reveal, SectionHeading, SpotlightCard, Logo
src/components/reactbits/  vendored ReactBits animation components
src/lib/site.js       links, copy, pricing regions and FAQ data
public/feel/          wheel engine (reader.js) + live site captures for the demo
public/               icons, og-image.png, fonts/
```

## Feel-it demo pages

`src/components/ScrollLab.jsx` shows the same page twice: once with the OS
wheel, once with WinScroll's inertia engine (`public/feel/reader.js`). The
engine can only run on a same-origin document, and Apple/ESPN/Figma all refuse
to be framed, so the demo serves **captured copies** of those pages instead of
iframing the live sites.

Captures live in `public/feel/live/` and are regenerated with:

```bash
npm run snapshot:feel
```

That script drives a local Chromium/Edge/Chrome, waits for the page to render,
drops consent banners and floating widgets, promotes lazy images to real `src`
values, rewrites every asset URL to absolute, and strips scripts so the page is
static. Set `CHROME_PATH` if the browser is somewhere unusual.

The captures keep loading CSS, images and video from the original CDNs, so they
are visual snapshots, not self-contained copies. Re-run the script when they go
stale, and keep the "Open <site>" link honest about where the content came from.

## Editing links and copy

- Download / version / site URL: `src/lib/site.js`
- FAQ content: `src/lib/site.js`
- Feature copy: `src/components/Features.jsx`
- Hero headline: `src/components/Hero.jsx`
- Feel-it demo pages: `public/feel/live/*.html` (regenerate with `npm run snapshot:feel`)
- Theme colors and animation tokens: `tailwind.config.js` and `src/index.css`
- Canonical/OG site URL: `VITE_SITE_URL` env var (falls back to `src/lib/site.js`)
