import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://antoniolulee.github.io',
  base: process.env.PAGES_BASE ?? '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwind()] },
});
