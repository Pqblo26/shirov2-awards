export interface AwardGroup {
  name: string;
  categories: string[];
}

export const awardGroups: AwardGroup[] = [
  {
    name: 'Ganadores del año',
    categories: ['Anime del año', 'Película del año', 'Mejor chico', 'Mejor chica', 'Mejor pareja', 'Mejor opening', 'Mejor ending'],
  },
  { name: 'Temporadas', categories: ['Invierno', 'Primavera', 'Verano', 'Otoño'] },
  { name: 'Aspecto técnico', categories: ['Adaptación', 'Animación', 'Banda sonora', 'Estudio'] },
  { name: 'Actores de voz', categories: ['Actor de voz', 'Actriz de voz'] },
  {
    name: 'Géneros',
    categories: ['Acción', 'Aventura', 'Comedia', 'Drama', 'Deporte', 'Romance', 'Sci-fi o mecha', 'Slice of life', 'Sobrenatural', 'Ecchi'],
  },
];

export const awardCategoryCount = awardGroups.reduce((total, group) => total + group.categories.length, 0);
