// Content collections: één bestand per project in src/content/projects/.
// Astro controleert of elk project alle velden heeft (schema).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      number: z.string(),            // '01'
      category: z.string(),          // 'School', 'Photography' …
      year: z.number(),
      summary: z.string(),
      order: z.number(),             // volgorde op Work
      featured: z.number().optional(), // positie op Home (1, 2, 3)
      tags: z.array(z.enum(['web-design', 'development', 'photography'])), // voor de filters op Work
      live: z.url().optional(),      // link naar de live site
      figma: z.url().optional(),     // link naar het ontwerp
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { projects };
