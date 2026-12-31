# Fusion Fit — Hazratganj, Lucknow (Demo Website)

Independent demonstration website for **Fusion Fit Gym**, Hazratganj, Lucknow, built with **Astro**, **JavaScript**, **Tailwind CSS v4**, and **Lucide**.

> **Disclaimer:** This is an independent demonstration project prepared for presentation purposes. It is not officially affiliated with, endorsed by, or operated by Fusion Fit.

## Tech Stack
- **Astro** (`7.x`) — static-first multi-page site with progressive client enhancements
- **JavaScript** (ES modules, no TypeScript)
- **Tailwind CSS** (`4.x` via `@tailwindcss/vite`)
- **Lucide** (`@lucide/astro`)
- **Deployment target:** Vercel (connect GitHub repository with default Astro preset)

## Pages
- `/` — Home (full-screen muted hero video with poster fallback & pause toggle, concise intro & main floor photo, recurring Google review themes, staggered authentic gallery, membership pricing preview, location/hours & CTA)
- `/about` — About (authentic wide gym overview, training space, community session photo, recurring review themes, verified on-site essentials)
- `/facilities` — Facilities (cardio, strength machines, free weights diptych, open training floor, warm cedar sauna section, practical amenities)
- `/membership` — Membership (exact pricing comparison for 1, 3, 6 and 12 month plans with per-plan WhatsApp enquiry actions, phone CTA, front desk hours & verified facility index)
- `/contact` — Contact (verified address, copy-to-clipboard button, clickable phone/WhatsApp links, operating hours table, genuine Google Maps embed & directions link)
- `/404` — Branded not-found page

## Authentic Media Assets
See [public/images/README.md](./public/images/README.md) for the complete asset inventory:
- `public/images/fusion-fit/` — curated, optimised Fusion Fit Hazratganj photographs and brand reference
- `public/videos/fusion-fit-hero.mp4` — homepage background hero video

Drop replacement photos for the remaining unphotographed slots (`facilities-sauna`, `contact-building-exterior`) into `public/images/` and run `npm run build` to automatically replace the placeholders.

## Membership Pricing
Defined in a single source of truth in `src/data/site.js`:
- 1 Month: ₹3,000
- 3 Months: ₹8,000
- 6 Months: ₹12,000
- 12 Months: ₹15,000

## Canonical URL & Deployment
Once deployed to a production domain, set `site` in `astro.config.mjs`:

```js
export default defineConfig({
  site: 'https://your-domain.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
```

## Commands
```sh
npm install
npm run dev
npm run build
npm run preview
```
