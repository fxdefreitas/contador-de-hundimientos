# Contador de hundimientos

Web para llevar la cuenta de tus andanzas en Sea of Thieves: barcos a pique, bestias cazadas y grumetes al agua.

## Qué cuenta

- Barcos hundidos: balandros, bergantines y galeones.
- Megalodones y krakens.
- Las veces que te han hundido.
- Las caídas por la borda de cada pirata de tu tripulación.

Todo se suma y se resta con los botones **+** y **−**. Puedes añadir y eliminar piratas, y reiniciar los contadores conservando sus nombres.

## Bitácora

Genera una imagen con la fecha y todos los contadores. En PC se descarga; en móvil y tableta se abre el menú de compartir para enviarla por WhatsApp, Discord u otra aplicación (si el navegador no lo permite, se descarga).

## Cómo usarla

Abre `index.html` en el navegador. No hay que instalar ni compilar nada.

Para compartir desde el móvil, la web tiene que estar publicada con `https`.

## Tus datos

Se guardan en el `localStorage` del navegador: no hay cuentas, servidor ni base de datos. Cada navegador y dispositivo lleva su propia cuenta, y si borras los datos del navegador, se pierde.

## Publicar en GitHub Pages

1. Sube el proyecto a la rama `main` de un repositorio de GitHub (público, si tu cuenta es gratuita).
2. En el repositorio, entra en **Settings → Pages**.
3. Elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | La página |
| `css/styles.css` | Estilos |
| `js/app.js` | Lógica |
| `specs/mvp.md` | Requisitos y criterios de aceptación |

Hecha con HTML, CSS y JavaScript sin framework. La única dependencia externa son las fuentes de Google Fonts.

---

Proyecto no oficial, sin relación con Rare ni con Xbox. Sea of Thieves es una marca de sus propietarios.
