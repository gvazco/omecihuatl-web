import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const trabajos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trabajos' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['Velas', 'Jabones', 'Cerámica', 'Pintura']),
    date: z.coerce.date(),
    cover: z.string(),
    coverAlt: z.string(),
    destacado: z.boolean().default(false),
  }),
});

export const collections = { trabajos };
