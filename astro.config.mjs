// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site.ts';

// Les fiches projet en brouillon (draft: true) sont en noindex : on les garde aussi hors du plan du site.
const projectsDir = new URL('./src/content/projects/', import.meta.url);
const draftPaths = readdirSync(projectsDir)
  .filter((file) => file.endsWith('.md'))
  .filter((file) => {
    const frontmatter = readFileSync(new URL(file, projectsDir), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    return /^draft:\s*true\s*$/m.test(frontmatter);
  })
  .map((file) => `/realisations/${file.replace(/\.md$/, '')}/`);

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !draftPaths.some((path) => page.endsWith(path)) })],
  build: { inlineStylesheets: 'auto' },
});
