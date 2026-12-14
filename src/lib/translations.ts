import { getCollection, type CollectionEntry } from 'astro:content';

export type Translation = CollectionEntry<'traducciones'>;
type Status = Translation['data']['status'];
type Format = Translation['data']['format'];

export const statusLabels: Record<Status, string> = {
  'en-curso': 'En curso',
  finalizado: 'Finalizado',
  pausado: 'Pausado',
  cancelado: 'Cancelado',
  proximamente: 'Próximamente',
};

export const formatLabels: Record<Format, string> = {
  tv: 'TV',
  'tv-short': 'TV Short',
  ova: 'OVA',
  ona: 'ONA',
  especial: 'Especial',
  pelicula: 'Película',
};

const singleEpisodeFormats: Format[] = ['pelicula', 'especial', 'ova'];

export async function getTranslations(): Promise<Translation[]> {
  const entries = await getCollection('traducciones');
  return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export function isSingleRelease({ data }: Translation): boolean {
  return singleEpisodeFormats.includes(data.format) && data.episodes.total === 1;
}

export function episodeProgress({ data }: Translation): string {
  const { released, total } = data.episodes;
  return total ? `${released}/${total}` : `${released}/?`;
}

export function episodeMarker(translation: Translation): { label: string; value: string } {
  const { format, episodes } = translation.data;
  if (format === 'pelicula') return { label: 'Película', value: '01' };
  if (format === 'ova' || format === 'especial') return { label: formatLabels[format], value: '01' };
  return { label: 'Ep', value: String(episodes.released).padStart(2, '0') };
}

export function releaseFilename(translation: Translation): string {
  const { title, shortTitle, format, episodes, video } = translation.data;
  const name = shortTitle ?? title;
  const episode = isSingleRelease(translation)
    ? format === 'ova'
      ? ' - OVA'
      : ''
    : ` - ${String(episodes.released).padStart(2, '0')}`;
  return `[ShiroSubs] ${name}${episode} [${video.resolution} ${video.codec}].${video.container.toLowerCase()}`;
}
