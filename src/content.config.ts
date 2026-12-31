import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({ base: './src/content/research', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    dates: z.string().nullish(),
    status: z.enum(['ongoing', 'in progress', 'completed', 'planned']).default('planned'),
    tags: z.array(z.string()).nullish().transform((tags) => tags ?? []),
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
    dates: z.string().nullish(),
    tags: z.array(z.string()).nullish().transform((tags) => tags ?? []),
    previewImage: image().optional(),
    previewAlt: z.string().default(''),
  }),
});

const personal = defineCollection({
  loader: glob({ base: './src/content/personal', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    dates: z.string().nullish(),
    tags: z.array(z.string()).nullish().transform((tags) => tags ?? []),
    previewImage: image().optional(),
    previewAlt: z.string().default(''),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({ title: z.string(), eyebrow: z.string().nullish().transform((value) => value ?? undefined), heading: z.string().nullish().transform((value) => value ?? ''), intro: z.string().nullish().transform((value) => value ?? ''), portrait: image().optional(), portraitAlt: z.string().default(''), slideshow: z.array(z.object({ image: image(), alt: z.string() })).default([]) }),
});

export const collections = { research, projects, personal, pages };
