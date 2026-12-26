"use strict";

const CLAVE = "contador-hundimientos";
const MAX_GRUPOS = 10; // a partir de 50 las muescas se resumen

const CONTADORES = [
  { clave: "balandro",     nombre: "Balandro",    lista: "barcos",    mastiles: 1 },
  { clave: "bergantin",    nombre: "Bergantín",   lista: "barcos",    mastiles: 2 },
  { clave: "galeon",       nombre: "Galeón",      lista: "barcos",    mastiles: 3 },
  { clave: "megalodon",    nombre: "Megalodones", lista: "monstruos", icono: "megalodon" },
  { clave: "kraken",       nombre: "Krakens",     lista: "monstruos", icono: "kraken" },
  { clave: "vecesHundido", nombre: "Me han hundido", lista: "propio", icono: "hundido" }
];

const $ = (id) => document.getElementById(id);
const filas = new Map();        // clave de contador -> función que repinta su fila
let filasPiratas = [];

/* ---------- Datos ---------- */

const entero = (v) => Number.isSafeInteger(v) && v > 0 ? v : 0;
const igualar = (nombre) => nombre.normalize("NFC").toLocaleLowerCase("es");

function sanear(bruto) {
  const limpio = {};
  for (const c of CONTADORES) limpio[c.clave] = entero(bruto?.[c.clave]);
  limpio.piratas = (Array.isArray(bruto?.piratas) ? bruto.piratas : [])
    .filter((p) => typeof p?.nombre === "string" && p.nombre.trim())
    .map((p) => ({ nombre: p.nombre.trim(), caidas: entero(p.caidas) }));
  return limpio;
}

function avisar(mensaje) {
  $("aviso").textContent = mensaje;
  $("aviso").hidden = false;
}

function cargar() {
  let texto = null;
  try {
    texto = localStorage.getItem(CLAVE);
    return sanear(JSON.parse(texto));
  } catch {
    if (texto !== null) {
      try { localStorage.setItem(CLAVE + "-copia", texto); } catch {}
      avisar("Los datos guardados estaban dañados y se ha empezado de cero.");
    } else {
      avisar("El navegador no permite guardar datos: las cuentas se perderán al cerrar la página.");
    }
    return sanear(null);
  }
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
  } catch {
    avisar("No se ha podido guardar. Las cuentas se perderán al cerrar la página.");
  }
}

let datos = cargar();

/* ---------- Pintado ---------- */

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

// Las partes con clase "efecto" solo se ven durante la animación al sumar
function silueta(mastiles) {
  let velas = "";
  const hueco = 36 / (mastiles + 1);
  for (let i = 1; i <= mastiles; i++) {
    const x = i * hueco;
    velas += `<path d="M${x - 0.6} 2h1.2v15h-1.2z"/><path d="M${x + 1} 3q7 6 0 11z"/>`;
  }
  return `<svg class="icono barco" viewBox="0 0 36 24" aria-hidden="true">` +
    `<g class="cuerpo">${velas}<path d="M1 17h34l-5 6H7z"/></g>` +
    `<path class="efecto" opacity="0" fill="#ffc65c" d="M18 5l2 6l6-3l-3 6l6 3l-7 1l1 6l-5-4l-5 4l1-6l-7-1l6-3l-3-6l6 3z"/></svg>`;
}

const trazo = (grosor, d, extra = "") =>
  `<path ${extra} fill="none" stroke="currentColor" stroke-width="${grosor}" stroke-linecap="round" d="${d}"/>`;
const OLAS = trazo(2.4, "M2 20q4-3 8 0t8 0t8 0t8 0", 'class="olas"');
// El svg interior recorta lo que queda por debajo del agua
const sobreElAgua = (dibujo) => `<svg width="36" height="20" viewBox="0 0 36 20"><g class="cuerpo">${dibujo}</g></svg>`;

// Dibujos propios, en la misma caja que las siluetas de barco
const ICONOS = {
  megalodon: '<g class="cuerpo"><path fill-rule="evenodd" d="M1 4l8 8q4-3 9-3l4-8q1 5 4 8q6 1 9 6l-9 1l7 3q-6 4-13 2l-4 4l-1-5q-4 0-7-2l-7 4l4-8zM28.5 11.5a1.3 1.3 0 1 0 0 2.6a1.3 1.3 0 1 0 0-2.6z"/></g>' +
    trazo(2, "M31 8l3-4M33 13h3M31 21l3 2", 'class="efecto" opacity="0"'),
  kraken: '<g class="cuerpo"><path fill-rule="evenodd" d="M12 14C9 6 12 1 18 1s9 5 6 13zM15 7.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM21 7.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3z"/>' +
    trazo(2.2, "M13 13c-1 6-4 9-8 8s-4-6 0-6M16 14c0 5-1 8-4 9M20 14c0 5 1 8 4 9M23 13c1 6 4 9 8 8s4-6 0-6", 'class="tentaculos"') +
    '</g><g class="efecto" opacity="0"><circle cx="5" cy="6" r="2.5"/><circle cx="31" cy="5" r="3"/><circle cx="9" cy="2" r="1.4"/><circle cx="28" cy="12" r="1.6"/></g>',
  hundido: sobreElAgua('<g transform="rotate(28 18 14)"><path d="M6 11h24l-4 8H10z"/><path d="M17 1h1.6v10H17zM20 2q8 4 0 8z"/></g>') + OLAS +
    '<g class="efecto" opacity="0"><circle cx="8" cy="14" r="1.8"/><circle cx="28" cy="12" r="2.2"/><circle cx="18" cy="15" r="1.4"/></g>',
  caida: sobreElAgua('<circle cx="18" cy="9" r="4"/>' + trazo(2.4, "M15 18L9 13L7 4M21 18l6-5l2-9")) + OLAS +
    trazo(2, "M9 16L4 9M14 14l-2-9M22 14l2-9M27 16l5-7", 'class="efecto" opacity="0"')
};

const icono = (nombre) => `<svg class="icono ${nombre}" viewBox="0 0 36 24" aria-hidden="true">${ICONOS[nombre]}</svg>`;

// Reinicia la animación aunque se pulse varias veces seguidas
function animar(dibujo) {
  if (!dibujo) return;
  dibujo.classList.remove("animar");
  dibujo.getBoundingClientRect();
  dibujo.classList.add("animar");
}

// Grupos de cinco: cuatro palos y uno cruzado
const TRAZOS = ["M4 3 3 19", "M10 3 9.5 19", "M16 3v16", "M22 3l.5 16", "M1 16 27 6"];

function pintarMuescas(caja, valor, nueva) {
  const visibles = Math.min(valor, MAX_GRUPOS * 5);
  let html = "";
  for (let i = 0; i < visibles; i += 5) {
    const trazos = TRAZOS.slice(0, visibles - i).map((d, j) =>
      `<path d="${d}"${nueva && i + j === valor - 1 ? ' class="nueva"' : ""}/>`);
    html += `<svg viewBox="0 0 28 22">${trazos.join("")}</svg>`;
  }
  if (valor > visibles) html += `<span class="resto">y ${valor - visibles} más</span>`;
  caja.innerHTML = html;
}

function crearFila(nombre, leer, escribir) {
  const fila = crear("li", "fila");
  const info = crear("div");
  const titulo = crear("div", "nombre");
  titulo.append(crear("span", "", nombre));
  const muescas = crear("div", "muescas");
  muescas.setAttribute("aria-hidden", "true");
  info.append(titulo, muescas);

  const cifra = crear("output", "cifra");
  cifra.setAttribute("aria-label", nombre);

  const menos = crear("button", "paso", "−");
  const mas = crear("button", "paso mas", "+");
  menos.type = mas.type = "button";
  menos.setAttribute("aria-label", `Restar uno a ${nombre}`);
  mas.setAttribute("aria-label", `Sumar uno a ${nombre}`);
  const botones = crear("div", "botones");
  botones.append(menos, mas);

  const repintar = (nueva) => {
    const valor = leer();
    cifra.textContent = valor;
    menos.disabled = valor === 0;
    pintarMuescas(muescas, valor, nueva);
  };
  const cambiar = (paso) => {
    escribir(Math.max(0, leer() + paso));
    guardar();
    repintar(paso > 0);
    if (paso > 0) animar(titulo.querySelector(".icono"));
    if (menos.disabled && document.activeElement === menos) mas.focus();
  };
  menos.addEventListener("click", () => cambiar(-1));
  mas.addEventListener("click", () => cambiar(1));

  fila.append(info, cifra, botones);
  repintar();
  return { fila, info, titulo, repintar };
}

function pintarContadores() {
  for (const c of CONTADORES) {
    const { fila, titulo, repintar } = crearFila(
      c.nombre, () => datos[c.clave], (v) => { datos[c.clave] = v; });
    if (c.mastiles) titulo.insertAdjacentHTML("afterbegin", silueta(c.mastiles));
    if (c.icono) titulo.insertAdjacentHTML("afterbegin", icono(c.icono));
    $(c.lista).append(fila);
    filas.set(c.clave, repintar);
  }
}

function pintarPiratas() {
  filasPiratas = datos.piratas.map((pirata) => {
    const f = crearFila(pirata.nombre, () => pirata.caidas, (v) => { pirata.caidas = v; });
    f.titulo.insertAdjacentHTML("afterbegin", icono("caida"));
    const quitar = crear("button", "quitar", "Eliminar");
    quitar.type = "button";
    quitar.setAttribute("aria-label", `Eliminar a ${pirata.nombre}`);
    quitar.addEventListener("click", () => confirmar(
      `¿Eliminar a ${pirata.nombre}?`,
      "Se borrará su nombre y su cuenta de caídas.",
      "Eliminar pirata",
      () => {
        datos.piratas = datos.piratas.filter((p) => p !== pirata);
        guardar();
        pintarPiratas();
        $("nombre").focus();
      }));
    f.info.append(quitar);
    return f;
  });
  $("piratas").replaceChildren(...filasPiratas.map((f) => f.fila));
  $("vacio").hidden = datos.piratas.length > 0;
}

function repintarTodo() {
  filas.forEach((repintar) => repintar());
  pintarPiratas();
}

/* ---------- Bitácora en imagen ---------- */

const PAPEL = "#eadfc2", TINTA = "#2b2118", ROJO = "#8c392d";
const ANCHO = 1080, MARGEN = 90;
const SECCIONES = [["barcos", "Barcos hundidos"], ["monstruos", "Monstruos"], ["propio", "Mi barco"]];

// Convierte uno de los SVG de la página en una imagen en tinta, para el lienzo
async function estampa(svg) {
  const img = new Image();
  img.src = "data:image/svg+xml," + encodeURIComponent(svg.replace("<svg ",
    `<svg xmlns="http://www.w3.org/2000/svg" width="108" height="72" fill="${TINTA}" color="${TINTA}" `));
  await img.decode();
  return img;
}

async function dibujarBitacora() {
  const bloques = SECCIONES.map(([lista, titulo]) => ({
    titulo,
    filas: CONTADORES.filter((c) => c.lista === lista).map((c) => ({
      nombre: c.nombre, valor: datos[c.clave], svg: c.mastiles ? silueta(c.mastiles) : icono(c.icono)
    }))
  }));
  bloques.push({
    titulo: "Caídas por la borda",
    filas: datos.piratas.map((p) => ({ nombre: p.nombre, valor: p.caidas, svg: icono("caida") }))
  });
  for (const b of bloques) for (const f of b.filas) f.img = await estampa(f.svg);

  const raiz = getComputedStyle(document.documentElement);
  const titular = raiz.getPropertyValue("--titulo"), letra = raiz.getPropertyValue("--texto");
  // Sin conexión se usan las fuentes de reserva
  await Promise.allSettled([titular, letra].map((f) => document.fonts.load(`40px ${f}`)));

  const lienzo = document.createElement("canvas");
  lienzo.width = ANCHO;
  lienzo.height = 340 + bloques.reduce((alto, b) => alto + 110 + Math.max(b.filas.length, 1) * 110, 0);
  const g = lienzo.getContext("2d");

  const escribir = (texto, x, y, fuente, color = TINTA, alinear = "left", maximo) => {
    g.font = fuente;
    g.fillStyle = color;
    g.textAlign = alinear;
    g.fillText(texto, x, y, maximo);
  };
  const raya = (y, discontinua) => {
    g.setLineDash(discontinua ? [8, 8] : []);
    g.lineWidth = discontinua ? 1.5 : 3;
    g.strokeStyle = "rgb(43 33 24 / 0.45)";
    g.beginPath();
    g.moveTo(MARGEN, y);
    g.lineTo(ANCHO - MARGEN, y);
    g.stroke();
    g.setLineDash([]);
  };

  g.fillStyle = PAPEL;
  g.fillRect(0, 0, ANCHO, lienzo.height);
  g.strokeStyle = TINTA;
  g.lineWidth = 6;
  g.strokeRect(30, 30, ANCHO - 60, lienzo.height - 60);
  g.lineWidth = 2;
  g.strokeRect(44, 44, ANCHO - 88, lienzo.height - 88);

  const fecha = new Date().toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
  escribir("BITÁCORA DE A BORDO", ANCHO / 2, 165, `96px ${titular}`, TINTA, "center", ANCHO - 2 * MARGEN);
  escribir(fecha, ANCHO / 2, 220, `36px ${letra}`, ROJO, "center");
  raya(255);

  let y = 260;
  for (const b of bloques) {
    escribir(b.titulo.toUpperCase(), MARGEN, y + 80, `56px ${titular}`, ROJO);
    y += 110;
    if (!b.filas.length) {
      escribir("Sin tripulación anotada.", MARGEN, y + 60, `34px ${letra}`);
      y += 110;
    }
    for (const f of b.filas) {
      g.drawImage(f.img, MARGEN, y + 14, 72, 48);
      escribir(f.nombre, MARGEN + 96, y + 50, `40px ${letra}`, TINTA, "left", 650);
      escribir(f.valor, ANCHO - MARGEN, y + 70, `72px ${titular}`, TINTA, "right");

      // Las mismas muescas que en la página
      g.save();
      g.translate(MARGEN + 96, y + 64);
      g.scale(1.4, 1.4);
      g.strokeStyle = TINTA;
      g.lineWidth = 2.2;
      g.lineCap = "round";
      const visibles = Math.min(f.valor, MAX_GRUPOS * 5);
      for (let i = 0; i < visibles; i += 5) {
        for (const d of TRAZOS.slice(0, visibles - i)) g.stroke(new Path2D(d));
        g.translate(34, 0);
      }
      if (f.valor > visibles) escribir(`y ${f.valor - visibles} más`, 0, 16, `18px ${letra}`);
      g.restore();

      raya(y + 105, true);
      y += 110;
    }
  }
  return lienzo;
}

// En móviles y tabletas (puntero táctil) se comparte; en PC se descarga
const tactil = matchMedia("(pointer: coarse)").matches;
const puedeCompartir = tactil &&
  !!navigator.canShare?.({ files: [new File([], "bitacora.png", { type: "image/png" })] });

function descargar(archivo) {
  const enlace = crear("a");
  enlace.href = URL.createObjectURL(archivo);
  enlace.download = archivo.name;
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
}

async function exportar() {
  const boton = $("exportar");
  boton.disabled = true;
  try {
    const lienzo = await dibujarBitacora();
    const imagen = await new Promise((listo, fallo) =>
      lienzo.toBlob((b) => b ? listo(b) : fallo(new Error("Lienzo vacío")), "image/png"));
    const archivo = new File([imagen],
      `bitacora-${new Date().toLocaleDateString("sv")}.png`, { type: "image/png" });
    if (!puedeCompartir) {
      descargar(archivo);
    } else {
      try {
        await navigator.share({ files: [archivo] });
      } catch (e) {
        // AbortError: se ha cerrado el menú sin compartir
        if (e.name !== "AbortError") descargar(archivo);
      }
    }
  } catch {
    avisar("No se ha podido crear la imagen de la bitácora.");
    $("aviso").scrollIntoView({ block: "nearest" });
  } finally {
    boton.disabled = false;
  }
}

/* ---------- Acciones ---------- */

let alConfirmar = null;

function confirmar(titulo, texto, boton, accion) {
  $("d-titulo").textContent = titulo;
  $("d-texto").textContent = texto;
  $("d-confirmar").textContent = boton;
  alConfirmar = accion;
  $("dialogo").returnValue = "";
  $("dialogo").showModal();
}

$("dialogo").addEventListener("close", () => {
  if ($("dialogo").returnValue === "confirmar") alConfirmar();
  alConfirmar = null;
});

if (puedeCompartir) $("exportar").textContent = "Compartir bitácora";
$("exportar").addEventListener("click", exportar);

$("reiniciar").addEventListener("click", () => confirmar(
  "¿Reiniciar los contadores?",
  "Todas las cuentas volverán a cero. Los nombres de la tripulación se conservan.",
  "Reiniciar",
  () => {
    for (const c of CONTADORES) datos[c.clave] = 0;
    datos.piratas.forEach((p) => { p.caidas = 0; });
    guardar();
    repintarTodo();
  }));

$("alta").addEventListener("submit", (e) => {
  e.preventDefault();
  const campo = $("nombre");
  const nombre = campo.value.trim();
  let error = "";
  if (!nombre) error = "Escribe un nombre para añadir al pirata.";
  else if (datos.piratas.some((p) => igualar(p.nombre) === igualar(nombre)))
    error = `${nombre} ya está en la tripulación. Usa otro nombre.`;

  $("error").textContent = error;
  campo.setAttribute("aria-invalid", error ? "true" : "false");
  if (!error) {
    datos.piratas.push({ nombre, caidas: 0 });
    guardar();
    pintarPiratas();
    campo.value = "";
  }
  campo.focus();
});

$("nombre").addEventListener("input", () => {
  $("error").textContent = "";
  $("nombre").removeAttribute("aria-invalid");
});

// Mantiene al día otras pestañas abiertas para que no se pisen los datos
window.addEventListener("storage", (e) => {
  if (e.key !== CLAVE && e.key !== null) return;
  if ($("dialogo").open) $("dialogo").close();
  datos = cargar();
  repintarTodo();
});

pintarContadores();
pintarPiratas();
