// Defines the shape of every piece of content on the site.
// If a content file is missing a required field, `npm run build` stops and tells you which one.
import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

// A piece of text in both languages.
const bi = z.object({ en: z.string(), ar: z.string() });
// A list of bullet points in both languages.
const biList = z.object({ en: z.array(z.string()), ar: z.array(z.string()) });

const projects = defineCollection({
  // One Markdown file per project in src/content/projects/
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: bi,
    direction: z.enum(['engineering', 'web']),
    category: bi,
    status: z.enum(['completed', 'simulation', 'prototype', 'in-progress']),
    team: z.enum(['individual', 'team']).optional(),
    year: z.number().optional(),
    context: bi.optional(),
    order: z.number().default(100), // lower numbers appear first
    featured: z.boolean().default(false), // show on the home page
    tools: z.array(z.string()),
    summary: bi,
    whatItDoes: biList,
    result: bi.optional(),
    credit: bi.optional(),
    link: z.string().url().optional(), // live demo, e.g. a web app
    media: z
      .object({
        // Paths inside /public, e.g. "/images/projects/power-supply/cover.jpg"
        cover: z.string().optional(),
        coverAlt: bi.optional(),
        gallery: z
          .array(z.object({ src: z.string(), alt: bi }))
          .default([]),
        video: z.string().url().optional(), // e.g. a YouTube link
      })
      .default({ gallery: [] }),
  }),
});

const certificates = defineCollection({
  loader: file('src/content/certificates.json'),
  schema: z.object({
    title: bi,
    provider: bi,
    year: z.number(),
    details: bi.optional(),
    image: z.string().optional(), // path inside /public, optional
  }),
});

const skills = defineCollection({
  loader: file('src/content/skills.json'),
  schema: z.object({
    order: z.number(),
    group: bi,
    items: z.array(z.string()),
    // Slugs of projects that show this skill (file names in src/content/projects without .md)
    projects: z.array(z.string()).default([]),
  }),
});

const services = defineCollection({
  loader: file('src/content/services.json'),
  schema: z.object({
    order: z.number(),
    title: bi,
    text: bi,
    includes: biList,
    note: bi.optional(),
  }),
});

export const collections = { projects, certificates, skills, services };
