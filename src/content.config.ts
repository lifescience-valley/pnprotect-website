import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// Rechtstexte (Impressum, Datenschutz, AGB) je Sprache als Markdown.
// Dateien liegen unter src/content/legal/<lang>/<slug>.md
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
});

export const collections = { legal };
