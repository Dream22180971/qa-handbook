import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const book = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/book' }),
  schema: z.object({
    title: z.string().optional(),
  }),
});

const resourceDocs = defineCollection({
  loader: glob({ pattern: '*.md', base: './public/resources' }),
  schema: z.object({}).passthrough(),
});

export const collections = { book, resourceDocs };
