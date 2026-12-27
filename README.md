# Mario Ibarra · Portafolio

Sitio personal bilingüe en React, Vite y TypeScript. La portada integra la identidad de Orbit y los accesos de Pop. El explorador de proyectos está basado en Canvas y el blog en Stack. Los artículos se leen en el navegador. El proyecto no requiere credenciales ni accede a la red local.

## Desarrollo

Usa Node.js 22.12 o posterior compatible con Vite 7.

```sh
npm ci
npm run dev
npm run typecheck
npm run build:preview
npm run preview
```

El sitio genera HTML independiente por ruta en `dist/`. Usa `npm test` después de compilar. La versión de revisión desactiva la indexación. La opción `npm run build:public` la activa. En Vercel, `npm run build` activa la indexación solo en producción.

El carrusel de la portada permite elegir cualquiera de los seis proyectos. También se puede navegar con las flechas del teclado o deslizando sobre las capturas. La página `/proyectos/` abre la cuadrícula completa. El blog permite filtrar por tema. El selector ES/EN conserva la página, el proyecto, el artículo o el filtro activo.

## Estructura

- `src/pages/` contiene las páginas interiores y el blog. `src/hero.tsx` y `src/Sections.tsx` componen la portada.
- `src/components/` contiene los lectores, las demos de agentes, el panel de ejemplo y el perfil. En `src/components/Projects.tsx` se configuran los logos de `public/marks/`, extraídos de cada app. Las dos demos de orquestación son ilustrativas. El panel de contabilidad utiliza cifras sintéticas sin enlazar a cuentas reales.
- `src/content.ts` reúne los textos bilingües, el correo, LinkedIn y los proyectos. Para reordenar las capturas cambia el campo `order`. Los números corresponden a los sufijos de archivo en `public/work/`. Cada proyecto tiene tres imágenes. Billqo muestra el dashboard, los análisis y los presupuestos de la UI de main con datos de ejemplo. Question Maxxing solo tiene una ficha interna.
- `src/posts.ts` reúne seis artículos de muestra. Para agregar otro duplica una entrada, asigna un slug único y traduce título, introducción y párrafos. Puedes incluir `snippet` para código o `video` para enlazar una publicación. No se generan archivos descargables.
- `src/routes.ts` define las rutas y los textos para buscadores. `src/render.tsx` y `scripts/build.mjs` generan el HTML, alternancias de idioma, URL canónicas, datos estructurados, sitemap y robots. Configura el dominio en las constantes de URL antes de migrar el sitio a otro dominio.
- La diferencia de diez puntos de Cuantly describe una prueba personal aún sin protocolo publicado. No se ha confirmado el modelo de referencia. La ficha de Google DeepMind se incluye por separado para explicar la métrica.
- La bandera procede de flag-icons y conserva su licencia MIT en `public/img/`. Los logotipos de tecnología se cargan desde React Icons. Las capturas de producto conservan el idioma original de las interfaces.
