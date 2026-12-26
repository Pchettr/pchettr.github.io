import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({ base: './src/content/research', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['ongoing', 'completed', 'planned']).default('planned'),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date().optional(),
    previewImage: image().optional(),
    previewAlt: z.string().default(''),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    previewImage: image().optional(),
    previewAlt: z.string().default(''),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: z.object({ title: z.string(), eyebrow: z.string().optional(), heading: z.string(), intro: z.string() }),
});

export const collections = { research, projects, pages };
