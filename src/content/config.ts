import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    draft: z.boolean().optional().default(false),
  }),
});

const links = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    category: z.enum(['Articles', 'Podcasts', 'Research', 'Videos']),
    description: z.string(),
    date: z.coerce.date(),
  }),
});

const videos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    youtubeId: z.string(),
    series: z.string(),
    format: z.enum(['Video', 'Short']).default('Video'),
    duration: z.coerce.number().optional(),
    description: z.string(),
    related: z.string().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { blog, links, videos };
