import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(["Completed", "Tested prototype", "Ongoing", "Concept", "Needs details"]).default("Needs details"),
    interests: z.array(z.string()).default([]),
    role: z.string().optional(),
    team: z.string().optional(),
    challenge: z.string().optional(),
    testing: z.string().optional(),
    evidence: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    featuredOrder: z.number().optional(),
    startDate: z.string().regex(/^\d{4}(-\d{2})?$/).optional(),
    timeLabel: z.string().optional(),
    season: z.enum(["winter", "spring", "summer", "autumn"]).optional(),
    sequence: z.number().int().positive().optional(),
    endDate: z.string().regex(/^\d{4}(-\d{2})?$/).optional(),
    facets: z.object({
      type: z.array(z.string()).default([]),
      area: z.array(z.string()).default([]),
      method: z.array(z.string()).default([])
    }).default({}),
    tags: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    card: z.object({ src: z.string(), alt: z.string() }).optional(),
    cover: z.string().optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    videoEmbed: z.string().url().optional(),
    videoTitle: z.string().optional(),
    model: z.string().optional(),
    modelAlt: z.string().optional(),
    externalUrl: z.string().url().optional(),
    milestones: z.array(z.object({
      date: z.string().regex(/^\d{4}(-\d{2})?$/),
      title: z.string(),
      detail: z.string().optional()
    })).default([])
  })
});

export const collections = { projects };
