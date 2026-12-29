import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import type { Plugin } from 'vite';
import { articles } from './src/data/site';

const SITE_URL = 'https://ibms.sn';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Une page HTML par article, pour que WhatsApp, Facebook et LinkedIn
// affichent son titre, son résumé et son image quand on partage le lien.
function articlePreviews(): Plugin {
  return {
    name: 'article-previews',
    apply: 'build',
    closeBundle() {
      const dist = fileURLToPath(new URL('./dist', import.meta.url));
      const template = readFileSync(`${dist}/index.html`, 'utf-8');

      for (const article of articles) {
        const path = `/blog/${article.slug ?? article.num}`;
        const image = article.image.startsWith('/') ? `${SITE_URL}${article.image}` : article.image;
        const values: Record<string, string> = {
          description: article.excerpt,
          'og:title': article.title,
          'og:description': article.excerpt,
          'og:type': 'article',
          'og:image': image,
          'og:url': `${SITE_URL}${path}`,
          'twitter:title': article.title,
          'twitter:description': article.excerpt,
          'twitter:image': image,
        };

        let html = template.replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(article.title)} | IBMS</title>`);
        for (const [key, value] of Object.entries(values)) {
          html = html.replace(
            new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*"`),
            (_match, start: string) => `${start}${escapeHtml(value)}"`
          );
        }

        mkdirSync(`${dist}${path}`, { recursive: true });
        writeFileSync(`${dist}${path}/index.html`, html);
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), articlePreviews()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
