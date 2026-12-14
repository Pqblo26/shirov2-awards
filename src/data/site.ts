export const site = {
  name: 'Shiro Nexus',
  description: 'Anime subtitulado al español por ShiroSubs, los Shiro Awards y las votaciones de la comunidad.',
  author: 'Pablo (Shiro)',
  links: [
    { label: 'Discord', href: 'https://discord.gg/vR57X7vtSd' },
    { label: 'X', href: 'https://x.com/shirooo26' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@shirooo260' },
    { label: 'GitHub', href: 'https://github.com/Pqblo26' },
  ],
};

export const navigation = [
  { label: 'Traducciones', href: '/traducciones' },
  { label: 'Premios', href: '/premios' },
  { label: 'Votaciones', href: '/votaciones' },
  { label: 'Ranking', href: '/ranking' },
  { label: 'Sobre mí', href: '/sobre-mi' },
];

export const workStages = [
  { id: 'traduccion', code: 'TRAD', label: 'Traducción', active: 'Traduciendo' },
  { id: 'edicion', code: 'EDIC', label: 'Edición', active: 'Editando' },
  { id: 'correccion', code: 'CORR', label: 'Corrección', active: 'Corrigiendo' },
  { id: 'qc', code: 'QC', label: 'Control', active: 'Revisando' },
  { id: 'encoding', code: 'ENC', label: 'Encoding', active: 'Codificando' },
  { id: 'subida', code: 'UP', label: 'Subida', active: 'Subiendo' },
] as const;
