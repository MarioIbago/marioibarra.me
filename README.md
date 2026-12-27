# Mario Ibarra · Portafolio

Sitio bilingüe en React, Vite y TypeScript. El HTML se genera por ruta en español y en inglés. El tema inicial sigue al sistema y se puede cambiar desde el encabezado. La navegación conserva la elección de idioma y la primera visita usa inglés si es el idioma principal del navegador.

## Desarrollo local

Con Node.js 22.12 o posterior y npm, ejecuta los siguientes comandos.

```sh
npm ci
npm run dev
npm run build:preview
npm test
npm run preview
```

El sitio genera 30 rutas. Las pruebas verifican enlaces internos, datos estructurados, indexación, marcas, capturas y contenido. Vercel usa la configuración de Vite, compila en `dist/` y ejecuta las pruebas antes de servir el resultado. El build de producción activa la indexación. En otros entornos está desactivada. Para comprobarlo en local, usa `npm run build:public` y después `npm test`.

## Mantenimiento

- `src/content.ts` reúne los textos bilingües y el orden de las tres capturas de cada producto en `public/work/`.
- `src/pages/ProjectCase.tsx` contiene las páginas de producto. `src/components/Gallery.tsx` incluye controles de teclado, gestos y vista ampliada. Question Maxxing solo tiene una ficha interna.
- Los movimientos de Billqo y los ejemplos de supervisión de Cuantly Competition usan datos sintéticos. Las capturas 2 y 3 de Competition son recreaciones de la interfaz. Los flujos de agentes de Jarnes y Cuantly son ilustrativos. La medición AIME del Home Lab es una evaluación personal sin protocolo publicado.
- El artículo bilingüe sobre AI harnesses y la revisión interactiva de facturas están en `src/posts.ts` y `src/components/HarnessArticle.tsx`.
- `src/routes.ts`, `src/render.tsx` y `scripts/build.mjs` definen las rutas, las etiquetas SEO, el sitemap y robots.txt. El origen canónico es https://www.marioibarra.me. Para cambiarlo se puede definir VITE_SITE_ORIGIN antes de compilar.
- `src/components/Profile.tsx` y `LogoLoop.tsx` incluyen los logos y el carrusel del stack. Los iconos de LobeHub se usan bajo licencia MIT. La licencia de Press Start 2P está en `public/fonts/` y la de flag-icons en `public/img/`.

- La presentación en español y los GIF de Cuantly y Competition están en public/media/. El video tiene preload=none. Los GIF se cargan al entrar en pantalla y admiten pausa. El modo de movimiento reducido requiere iniciarlos manualmente. El reproductor oculta el control de descarga en navegadores compatibles. Los archivos públicos siguen siendo accesibles por URL.
- El diagrama en src/pages/LabPage.tsx ilustra las rutas de red sin revelar direcciones internas. El mapa de Medical AI usa vectores sintéticos de tres dimensiones.
