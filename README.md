# Mario Ibarra · Bit + Canvas

Sitio personal bilingüe en React, Vite y TypeScript. La vista de revisión reúne diez portadas y diez diseños del blog. Los artículos se leen en el navegador. El proyecto no requiere credenciales ni accede a la red local.

## Desarrollo

Usa Node.js 22.12 o posterior compatible con Vite 7.

```sh
npm ci
npm run dev
npm run typecheck
npm run build:preview
npm run preview
```

La salida estática queda en `dist/`. Cada ruta tiene un HTML independiente. `npm run build:public` activa la indexación y retira el selector. El comando `npm run build` usa el modo público en producción de Vercel y el de revisión en los demás entornos. El sitio público usa Bit+ por defecto hasta que se elija otra dirección. Antes de publicarlo revisa la selección, los artículos y la medición propia del Lab.

## Cómo revisar

- `/?compare=1` abre las portadas. `/blog/?compare=1` abre las propuestas de blog. Puedes alternar entre escritorio y móvil, seleccionar favoritos locales y ocultar el selector.
- `/?v=10` muestra Canvas+ y `/blog/?v=7` abre Dev. Agrega `&view=clean` para ver la página sin el selector.
- `/en/` abre el sitio en inglés. El selector ES/EN conserva la página, el proyecto o el artículo.
- Los enlaces de portada conducen a `/proyectos/`, `/servicios/`, `/lab/`, `/sobre-mi/`, `/contacto/` y `/blog/`.

| Nº | Nombre | Portada | Blog |
| --- | --- | --- | --- |
| 01 | Bit+ | Mascota y objetos flotantes | Portada editorial con cinco lecturas |
| 02 | Split | Perfil en panel azul | Índice por tema con iconos |
| 03 | Orbit | Identidad centrada | Tres columnas |
| 04 | Desk | Ventana de escritorio | Explorador de artículos |
| 05 | Notas | Papel y tipografía manuscrita | Cuaderno numerado |
| 06 | Stack | Accesos en mosaico | Tarjetas asimétricas |
| 07 | Dev | Estilo de editor | Vista de código |
| 08 | Pop | Portada modular | Carrusel |
| 09 | Aura | Fondo difuminado | Artículo panorámico |
| 10 | Canvas+ | Carrusel y perfil lateral | Lectura con índice |

## Estructura

- `src/pages/` contiene las páginas interiores y los diez diseños de blog. `src/hero.tsx` y `src/Sections.tsx` componen la portada.
- `src/components/` contiene los lectores, las demos de agentes, el panel de ejemplo y el perfil. Las dos demos de orquestación son ilustrativas. El panel de contabilidad utiliza cifras sintéticas sin enlazar a cuentas reales.
- `src/content.ts` reúne los textos bilingües, el correo, LinkedIn y los proyectos. Para reordenar las capturas cambia el campo `order`. Los números corresponden a los sufijos de archivo en `public/work/`. Cada proyecto tiene tres imágenes. Billqo muestra el dashboard, los análisis y los presupuestos de la UI de main con datos de ejemplo. Question Maxxing solo tiene una ficha interna.
- `src/posts.ts` reúne seis artículos de muestra. Para agregar otro duplica una entrada, asigna un slug único y traduce título, introducción y párrafos. Puedes incluir `snippet` para código o `video` para enlazar una publicación. No se generan archivos descargables.
- `src/routes.ts` define las rutas y los textos para buscadores. `src/render.tsx` y `scripts/build.mjs` generan el HTML, alternancias de idioma, URL canónicas, datos estructurados, sitemap y robots. Configura el dominio en las constantes de URL antes de migrar el sitio a otro dominio.
- La diferencia de diez puntos de Cuantly describe una prueba personal aún sin protocolo publicado. No se ha confirmado el modelo de referencia. La ficha de Google DeepMind se incluye por separado para explicar la métrica.
- La bandera procede de flag-icons y conserva su licencia MIT en `public/img/`. Los logotipos de tecnología se cargan desde React Icons. Las capturas de producto conservan el idioma original de las interfaces.
