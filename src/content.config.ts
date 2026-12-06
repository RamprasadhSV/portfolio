import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Text fields may use markdown *italics* (species names) and **bold**;
// render them with `inline()` from src/lib/inline.ts.

const themes = ['Bioprocess', 'Molecular', 'Environment', 'Field and soil'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.string(), // display year, e.g. "2021–2022" or "2024 (to confirm)"
    sortDate: z.coerce.date(), // newest first
    theme: z.enum(themes).optional(), // required for grid projects
    meta: z.string(), // course, group or individual, dates
    oneLine: z.string(),
    sdgs: z.array(z.number().int().min(1).max(17)),
    inGrid: z.boolean().default(true), // shown in the All projects grid on Work
    featured: z.boolean().default(false),
    featuredOrder: z.number().optional(),
    label: z.string().optional(),
    position: z.string().optional(),
    hook: z.string().optional(),
    projectLine: z.string().optional(),
    photo: z.string().optional(), // id in src/data/photos.json
    home: z
      .object({
        order: z.number(),
        label: z.string(),
        title: z.string(),
        photo: z.string().optional(),
      })
      .optional(), // card on Home "From bench to field"
  }),
});

const chapters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/chapters' }),
  schema: z.object({
    num: z.string(), // "01"
    short: z.string(), // chapter bar label
    title: z.string(),
    placeYears: z.string(),
    quote: z.string(),
    photo: z.string().optional(),
    strip: z.array(z.string()).default([]),
    dark: z.boolean().default(false),
    onHome: z.boolean().default(false),
  }),
});

const postcards = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/postcards' }),
  schema: z.object({
    num: z.string(),
    place: z.string(),
    photo: z.string().optional(), // front photo id in photos.json
    note: z.string(),
    monthYear: z.string(),
    onHome: z.enum(['front', 'back']).optional(), // Home "Wish you were here"
  }),
});

export const collections = { projects, chapters, postcards };
