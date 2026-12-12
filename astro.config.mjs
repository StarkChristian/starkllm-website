import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { isolateDist } from './tools/bidi-isolate.mjs';

// Files are still written as about.html, tech-rag.html, ... but every public URL (links, canonical, sitemap) is the clean form /about, /tech-rag.
// Cloudflare Pages serves the clean form and 308-redirects *.html to it, so old .html links keep working.
export default defineConfig({
  site: 'https://www.starkllm.com',
  trailingSlash: 'ignore',
  cacheDir: './.astro-cache',
  build: { format: 'preserve' },
  // mixed right-to-left / left-to-right text: after the build every multi-part run of the other direction is isolated
  // (tools/bidi-isolate.mjs), so "StarkLLM 2.8.0" in a Persian sentence no longer shows as "2.8.0 StarkLLM"
  integrations: [{ name: 'bidi-isolate', hooks: { 'astro:build:done': ({ dir }) => { isolateDist(fileURLToPath(dir)); } } }],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
});
