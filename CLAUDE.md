# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Estado del proyecto

La web está en `index.html` (HTML en `index.html`, estilos en `css/styles.css` y lógica en `js/app.js`; sin compilación; la única dependencia externa son las fuentes de Google Fonts; se abre directamente en el navegador, así que `app.js` es un script clásico, no un módulo). No hay lint ni tests en el repositorio. La especificación, en español, es `specs/mvp.md`: la web es un contador para Sea of Thieves (barcos hundidos, megalodones, krakens, hundimientos propios y caídas de cada pirata).

## La especificación manda

`specs/mvp.md` contiene los requisitos (RF/RNF), el modelo de datos y los criterios de aceptación. Léela antes de implementar, y actualízala si cambia una decisión.

Distingue entre lo decidido y lo que no:

- **Requisitos:** sin base de datos ni servidor propio; los datos viven en `localStorage`; debe usarse sin scroll horizontal a 360 px de ancho.
- **Técnica:** se ha construido como propone la spec, con HTML, CSS y JavaScript sin framework. Se publicará como web estática en GitHub Pages.
- **Ideas opcionales:** no se han pedido; no las implementes sin consultarlo.

## Cómo funciona

Los contadores fijos se definen en la lista `CONTADORES`; añadir uno allí crea su fila, su clave en los datos y lo incluye en el reinicio. Los datos se guardan en `localStorage` bajo `contador-hundimientos` y pasan por `sanear()` al cargarlos.

La bitácora (`dibujarBitacora()`) pinta en un `<canvas>` los contadores de las listas de `SECCIONES` y las caídas de los piratas; un contador en una lista nueva no sale en la imagen si no se añade allí. `exportar()` la descarga en PC; con puntero táctil (móvil y tableta) la comparte con `navigator.share`, que necesita HTTPS, así que esa parte no se puede probar abriendo el archivo desde el disco.

Las rutas de `index.html` son relativas y deben seguir siéndolo: GitHub Pages sirve el proyecto desde una subcarpeta.
