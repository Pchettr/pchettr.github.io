// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import imageCaptions from './src/utils/rehype-image-captions.mjs';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://pchettr.github.io',
  base: '/',
  trailingSlash: 'always',
  markdown: { processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [imageCaptions, rehypeKatex] }) },
  vite: {
    plugins: [tailwindcss()]
  }
});
