import type { CollectionEntry } from 'astro:content';

type Season = CollectionEntry<'temporada'>['data']['season'];

export const seasonLabels: Record<Season, string> = {
  invierno: 'Invierno',
  primavera: 'Primavera',
  verano: 'Verano',
  otono: 'Otoño',
};
