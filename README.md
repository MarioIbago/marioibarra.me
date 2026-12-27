# Mario Ibarra · marioibarra.me

Portafolio en español e inglés. Diez propuestas navegables en una aplicación React con Vite y TypeScript. Cada propuesta tiene una URL propia y comparte el contenido para que se pueda evaluar el diseño en igualdad de condiciones.

## Desarrollo

Usa Node.js 22.12 o una versión posterior compatible con Vite 7.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

El directorio de salida es `dist/`. La página no requiere claves de API ni servicios de terceros. El selector guarda los favoritos únicamente en el navegador.

## Propuestas

Abre `/?compare=1` para ver la galería o usa las teclas de dirección izquierda y derecha para cambiar la versión. Añade `&lang=en` para inglés o `&view=clean` para ocultar por completo la barra de revisión.

| URL | Nombre | Diseño |
| --- | --- | --- |
| /?v=1 | Bit | Portada blanca con mascota 3D y vista de proyectos conmutable |
| /?v=2 | Alloy | Fondo negro, escultura de cromo, fichas en lista |
| /?v=3 | Pop | Cartel amarillo, tipografía condensada y personaje naranja |
| /?v=4 | Finder | Escritorio retro con accesos y ventanas |
| /?v=5 | Core | Terminal violeta, navegación lateral y chip 3D |
| /?v=6 | Sierra | Paisaje editorial a toda pantalla |
| /?v=7 | Index | Índice de seis proyectos y vista previa interactiva |
| /?v=8 | Notas | Cuaderno cuadriculado e ilustración a tinta |
| /?v=9 | Frame | Fotografía de estudio y estética cinematográfica |
| /?v=10 | Canvas | Carrusel de proyectos y perfil lateral |

## Edición

- Los textos bilingües, el correo, las métricas de Cuantly, los proyectos y las entradas están en `src/content.ts`. La sección de impacto y la biografía están en `src/Sections.tsx`.
- Para acompañar un video crea una entrada en `posts()` con un slug único, traducciones, los tres párrafos, el comando, el nombre del archivo y la URL opcional `video`. Coloca el recurso en `public/code/`. La vista de lectura permite copiar un enlace directo, por ejemplo `/?post=buscar-apuntes&view=clean`.
- Los recursos actuales son dos ejemplos ejecutables sin paquetes externos. Los subtítulos se procesan localmente y el buscador no consulta un modelo.
- Las 18 imágenes de `public/work/` corresponden a los seis proyectos. Cuantly y Jarnes se capturaron en sus webs publicadas. Las demás proceden de interfaces de la rama main renderizadas localmente con datos de ejemplo o sesiones de prueba. Las capturas mantienen el idioma original de cada interfaz. Question Maxxing carece de URL externa deliberadamente.
- Las imágenes de portada son ilustraciones y escenas generadas para explorar distintas identidades. No son fotos personales. Las miniaturas de `public/looks/` son capturas de las diez versiones en español.
- La rama es para comparar diseños. Mantiene `noindex` hasta la selección. Para la publicación definitiva conviene dejar la versión elegida, revisar las rutas de la versión anterior y activar la indexación con el dominio final.
