# Shiro Nexus

Web de ShiroSubs: traducciones de anime, Shiro Awards, votaciones y ranking semanal. Hecha con Astro, React (solo en lo interactivo) y Tailwind, desplegada en Vercel.

## Desarrollo

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # comprueba tipos y genera la web
```

Necesitas Node 22 o superior.

## Contenido

Todo el contenido está en Markdown dentro de `src/content/`:

| Carpeta | Qué contiene |
| --- | --- |
| `traducciones/` | Una ficha por serie, con sus descargas |
| `trabajo/` | El episodio en el que se está trabajando ahora y su fase |
| `votaciones/` | Cada votación con su pregunta, fechas y candidatos |
| `temporada/` | Los animes que entran en el ranking semanal |
| `premios/` | Un archivo por ganador de los Shiro Awards |

Los campos de cada colección están definidos en `src/content.config.ts`; si falta alguno, `npm run build` dice cuál.
