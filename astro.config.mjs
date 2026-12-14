import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://shironexus.vercel.app',
  adapter: vercel({ imageService: true }),
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    domains: ['s4.anilist.co', 'a.storyblok.com'],
  },
  redirects: {
    '/ranking-semanal': '/ranking',
    '/panel-admin': '/',
    '/admin-login': '/',
    '/traducciones/2025-04-07-mha': '/traducciones/my-hero-academia-youre-next',
    '/traducciones/2025-04-08-im-living-with-a-otaku-neet-kunoichi': '/traducciones/otaku-neet-kunoichi',
    '/traducciones/2025-04-10-i-have-a-crush-at-work': '/traducciones/i-have-a-crush-at-work',
    '/traducciones/2025-04-10-makina-sans-a-love-bot': '/traducciones/makina-san-love-bot',
    '/traducciones/2025-04-10-twins-hinahima': '/traducciones/twins-hinahima',
    '/traducciones/2025-04-10-yandere-dark-elf': '/traducciones/yandere-dark-elf',
  },
});
