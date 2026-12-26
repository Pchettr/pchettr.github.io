// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // Set SITE_URL before deploying (for example, https://your-username.github.io).
  // The base keeps project sites compatible with GitHub Pages while preserving local development.
  site: process.env.SITE_URL,
  base: process.env.GITHUB_ACTIONS ? '/PersonalWebsite' : '/',
  vite: {
    plugins: [tailwindcss()]
  }
});
