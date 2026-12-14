import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const translationStatus = z.enum(['en-curso', 'finalizado', 'pausado', 'cancelado', 'proximamente']);
const translationFormat = z.enum(['tv', 'tv-short', 'ova', 'ona', 'especial', 'pelicula']);
const workStage = z.enum(['traduccion', 'edicion', 'correccion', 'qc', 'encoding', 'subida']);
const season = z.enum(['invierno', 'primavera', 'verano', 'otono']);

const traducciones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/traducciones' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    publishedAt: z.coerce.date(),
    cover: z.url(),
    anilistUrl: z.url().optional(),
    status: translationStatus,
    category: z.enum(['anime', 'donghua', 'otro']).default('anime'),
    format: translationFormat,
    episodes: z.object({
      released: z.number().int().nonnegative(),
      total: z.number().int().positive().optional(),
    }),
    video: z.object({
      resolution: z.string(),
      codec: z.string(),
      audio: z.string().optional(),
      container: z.string().default('MKV'),
    }),
    downloads: z
      .array(
        z.object({
          label: z.string(),
          server: z.string(),
          url: z.url(),
          note: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

const trabajo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trabajo' }),
  schema: z.object({
    translation: reference('traducciones'),
    episode: z.number().int().positive(),
    stage: workStage,
    progress: z.number().min(0).max(100),
    updatedAt: z.coerce.date(),
  }),
});

const votaciones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/votaciones' }),
  schema: z.object({
    title: z.string(),
    question: z.string(),
    category: z.string(),
    opensAt: z.coerce.date(),
    closesAt: z.coerce.date(),
    nominees: z
      .array(
        z.object({
          id: z.string().regex(/^[a-z0-9-]+$/),
          name: z.string(),
          image: z.url().optional(),
          detail: z.string().optional(),
        }),
      )
      .min(2),
  }),
});

const temporada = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/temporada' }),
  schema: z.object({
    title: z.string(),
    image: z.url(),
    season,
    year: z.number().int(),
    inRanking: z.boolean().default(true),
  }),
});

const premios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/premios' }),
  schema: z.object({
    year: z.number().int(),
    category: z.string(),
    winner: z.string(),
    detail: z.string().optional(),
    image: z.url().optional(),
    infoUrl: z.url().optional(),
  }),
});

export const collections = { traducciones, trabajo, votaciones, temporada, premios };
