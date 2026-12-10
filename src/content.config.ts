import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const language = z.enum(['en', 'ar', 'fr', 'de']);

const packages = defineCollection({
  loader: glob({ base: './src/content/packages', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    slug: z.string(),
    lang: language,
    title: z.string(),
    summary: z.string(),
    durationDays: z.number().int().min(1),
    cities: z.array(z.string()),
    style: z.string(),
    priceFromUsd: z.number().nonnegative(),
    highlights: z.array(z.string()),
    itinerary: z.array(z.object({
      day: z.number().int().positive(),
      title: z.string(),
      description: z.string(),
      coordinates: z.tuple([z.number(), z.number()]),
    })),
    included: z.array(z.string()),
    excluded: z.array(z.string()),
    featured: z.boolean().default(false),
    lastUpdated: z.coerce.date(),
  }),
});

const destinations = defineCollection({
  loader: glob({ base: './src/content/destinations', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    slug: z.string(),
    lang: language,
    name: z.string(),
    region: z.string(),
    coordinates: z.tuple([z.number(), z.number()]),
    bestSeason: z.string(),
    recommendedDays: z.number().int().positive(),
    heroImage: z.object({
      url: z.url(),
      author: z.string(),
      license: z.string(),
      source: z.url(),
    }),
    highlights: z.array(z.string()),
    relatedPackages: z.array(z.string()),
  }),
});

const corridors = defineCollection({
  loader: glob({ base: './src/content/corridors', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    slug: z.string(),
    lang: language,
    originCountry: z.string(),
    primaryAirports: z.array(z.string()),
    bestHubs: z.array(z.string()),
    avgFlightHours: z.number().positive(),
    visaSummary: z.string(),
    currencyTip: z.string(),
    recommendedPackages: z.array(z.string()),
    lastVerified: z.coerce.date(),
  }),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    slug: z.string(),
    lang: language,
    title: z.string(),
    category: z.enum(['updates', 'guides', 'culture', 'practical']),
    publishedAt: z.coerce.date(),
    lastVerified: z.coerce.date(),
    author: z.string(),
    relatedTool: z.string().optional(),
    relatedPackage: z.string().optional(),
  }),
});

export const collections = { packages, destinations, corridors, blog };
