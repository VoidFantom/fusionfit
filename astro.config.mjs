import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Set `site` to the final production domain once deployed (e.g. https://your-domain.vercel.app)
  // to automatically emit <link rel="canonical"> and absolute Open Graph URLs.
  vite: {
    plugins: [tailwindcss()],
  },
});
