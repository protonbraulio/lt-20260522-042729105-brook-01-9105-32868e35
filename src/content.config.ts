import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    status: z.enum(['draft', 'scheduled', 'published']).optional().default('published'),
    draft: z.boolean().optional().default(false),
    publishAt: z.coerce.date().optional(),
    publishedAt: z.coerce.date().optional(),
    excerpt: z.string().optional().default(''),
    description: z.string().optional(),
    image: z.union([z.string(), z.object({ src: z.string(), alt: z.string().optional() })]).optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = {
  posts: postsCollection,
};
