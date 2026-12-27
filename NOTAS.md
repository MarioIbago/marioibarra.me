# Publicar una nota o recurso
1. Agrega una entrada a `lib/notes.ts` con slug único, título, resumen, fecha ISO, categoría y bloques de contenido.
2. Los bloques admiten párrafos, encabezados y código. Vincula opcionalmente video y repositorio.
3. Guarda archivos públicos para descarga en `public/recursos/` y referencia la ruta correspondiente en `downloads`.
4. Ejecuta `npm run build`, verifica la página y publica. La portada, índice de notas, URL individual y sitemap se actualizan automáticamente.
No publiques claves, datos privados o archivos de clientes.
