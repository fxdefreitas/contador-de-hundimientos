# Contador de hundimientos: requisitos

Web para llevar la cuenta, en Sea of Thieves, de los barcos hundidos, los megalodones, los krakens, las veces que me han hundido y las veces que un pirata se cae del barco.

## Requisitos funcionales

- [ ] **RF1.** Contar los barcos hundidos, con un contador separado por tipo de barco: balandro, bergantín y galeón.
- [ ] **RF2.** Contar los megalodones.
- [ ] **RF3.** Contar los krakens.
- [ ] **RF4.** Contar las veces que me han hundido.
- [ ] **RF5.** Todos los contadores (RF1 a RF4 y las caídas de cada pirata) se actualizan con botones de + y −, de uno en uno y sin bajar de cero.
- [ ] **RF6.** Registrar varios piratas por su nombre, cada uno con su contador de caídas, que empieza en cero.
- [ ] **RF7.** Eliminar un pirata registrado, pidiendo confirmación.
- [ ] **RF8.** Guardar los datos en el `localStorage` del navegador y recuperarlos al recargar la página o volver a abrirla.
- [ ] **RF9.** Botón para reiniciar, con confirmación previa: pone todos los contadores a cero, también en `localStorage`, y conserva los nombres de los piratas.
- [ ] **RF10.** Botón «Exportar bitácora», junto al de reiniciar, que genera una imagen PNG con la fecha y todos los contadores (también los piratas y sus caídas), con aspecto de página de bitácora. En PC la descarga. En móvil y tableta el botón se llama «Compartir bitácora» y abre el menú de compartir del sistema (WhatsApp, Discord…); si el navegador no lo permite, la descarga.

### Reglas para los nombres de pirata

- No se admiten nombres vacíos o formados solo por espacios.
- Se quitan los espacios al principio y al final.
- No puede haber dos piratas con el mismo nombre, sin distinguir mayúsculas de minúsculas.

## Requisitos no funcionales

- [ ] **RNF1.** No usar base de datos.
- [ ] **RNF2.** Diseño responsive: debe funcionar bien en móvil, tablet y escritorio.

## Técnica

- HTML, CSS y JavaScript puro, sin framework: `index.html`, `css/styles.css` y `js/app.js`.
- CSS Grid: filas de contadores, en una columna en móvil y dos en escritorio.
- Todos los contadores en un solo objeto, guardado como JSON.
- Publicación como web estática en GitHub Pages.
- Diseño inspirado en la estética de seaofthieves.com (fondo casi negro, crema, verde menta y rojo teja, titulares estrechos en mayúsculas y texto de letra antigua), con dibujos propios hechos en CSS y SVG, sin logos ni imágenes del juego.
- Cada barco, monstruo, pirata y el contador de hundimientos propios lleva junto al nombre un icono propio en SVG (silueta según el número de mástiles, megalodón, kraken, náufrago en el agua o barco yéndose a pique). Son decorativos y se ocultan en pantallas muy estrechas. Al sumar en un contador, su icono hace una animación breve relacionada con el dibujo (solo CSS y SVG; no se anima al restar ni si el sistema pide reducir el movimiento).
- Animación decorativa en la cabecera: dos barcos se cañonean hasta que uno se hunde, en bucle y alternando el ganador. Solo CSS y SVG; se queda quieta si el sistema pide reducir el movimiento.

### Modelo de datos

```json
{
  "balandro": 0,
  "bergantin": 0,
  "galeon": 0,
  "megalodon": 0,
  "kraken": 0,
  "vecesHundido": 0,
  "piratas": [
    { "nombre": "Nombre del pirata", "caidas": 0 }
  ]
}
```

## Ideas opcionales (no pedidas)

- Total de barcos hundidos.


## Criterios de aceptación

- [ ] Al pulsar + o − en cualquier contador, cambia en pantalla al momento, en una unidad y sin afectar a los demás.
- [ ] Ningún contador baja de cero.
- [ ] Al recargar la página, o al cerrar el navegador y volver a abrirla, se mantienen los valores.
- [ ] Al registrar un pirata, aparece su nombre con sus caídas a cero, y ambos se mantienen al recargar.
- [ ] No se puede registrar un nombre vacío ni repetido.
- [ ] Al confirmar la eliminación de un pirata, desaparece y no vuelve al recargar. Al cancelar, no cambia nada.
- [ ] Al confirmar el reinicio, todos los contadores quedan a cero y siguen a cero al recargar, y los nombres se conservan. Al cancelar, no cambia nada.
- [ ] En PC, al pulsar «Exportar bitácora» se descarga una imagen con los valores que se ven en pantalla.
- [ ] En móvil, con la web servida por HTTPS, al pulsar «Compartir bitácora» se abre el menú de compartir con esa imagen. Si se cierra sin compartir, no se descarga nada.
- [ ] En un móvil de 360 px de ancho se usa sin scroll horizontal.
- [ ] Funciona sin servidor propio ni base de datos.
