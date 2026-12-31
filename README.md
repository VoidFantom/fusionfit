# Fusion Fit — Hazratganj, Lucknow (Demo Website)

Independent demonstration website for **Fusion Fit Gym**, Hazratganj, Lucknow, built with **Astro**, **JavaScript**, **Tailwind CSS v4**, and **Lucide**.

> **Disclaimer:** This is an independent demonstration project prepared for presentation purposes. It is not officially affiliated with, endorsed by, or operated by Fusion Fit.

## Tech Stack
- **Astro** (`7.x`) — static-first multi-page site with zero unnecessary client hydration
- **JavaScript** (ES modules, no TypeScript)
- **Tailwind CSS** (`4.x` via `@tailwindcss/vite`)
- **Lucide** (`@lucide/astro`)
- **Deployment target:** Vercel (connect GitHub repository with default Astro preset)

## Pages
- `/` — Home (asymmetric split hero, verified trust strip, intro & review themes, staggered facilities showcase, location & hours preview, enquiry CTA)
- `/about` — About (training environment, equipment & amenities ledger, recurring Google review themes)
- `/facilities` — Facilities (anchor jump nav, cardio, strength, free weights diptych, warm cedar-tinted sauna band, lockers/showers/parking)
- `/membership` — Membership (transparent enquiry flow with phone & WhatsApp actions, no fabricated prices or fake forms)
- `/contact` — Contact (verified address, copy-to-clipboard button, clickable phone/WhatsApp links, operating hours table, genuine Google Maps embed & directions link)
- `/404` — Branded not-found page

## Adding Authentic Photographs
Drop genuine Fusion Fit photographs into `public/images/` using the exact base filenames listed in [public/images/README.md](./public/images/README.md). Supported extensions: `.avif`, `.webp`, `.jpg`, `.jpeg`, `.png`.

The `PhotoSlot` component automatically detects matching files at build time and swaps the studio placeholder matte for a responsive `<img>` element.

## Canonical URL & Deployment
Once deployed to a production domain, uncomment/set `site` in `astro.config.mjs`:

```js
export default defineConfig({
  site: 'https://your-domain.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
```

That automatically emits `<link rel="canonical">`, `og:url`, and `url` in the `ExerciseGym` JSON-LD structured data.

## Commands
```sh
npm install
npm run dev
npm run build
npm run preview
```
