import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    number: z.string(),
    stack: z.string(),
    status: z.string(),
    tags: z.array(z.string()),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    summary: z.string(),
    order: z.number().default(1),
  }),
});

export const collections = { projects };
