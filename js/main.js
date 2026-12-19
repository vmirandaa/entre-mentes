// Enredadera de la portada: elegir para quién es la ayuda filtra el equipo y prepara el mensaje de WhatsApp.
// Sin JavaScript las opciones solo bajan al equipo, que se ve completo.

const GRUPOS = {
  adultos: { nombre: "adultos", mensaje: "Hola, busco hora de psicólogo para mí." },
  ninos: { nombre: "niños y adolescentes", mensaje: "Hola, busco hora de psicólogo para mi hijo o hija." },
  parejas: { nombre: "parejas y familias", mensaje: "Hola, buscamos hora de terapia de pareja o familia." },
};
const MENSAJE_GENERAL = "Hola, quiero pedir hora en Entre Mentes.";

const opciones = document.querySelectorAll("[data-filtro]");
const personas = document.querySelectorAll("[data-atiende]");
const estado = document.getElementById("estado-equipo");
const verTodo = document.getElementById("ver-todo");
const escribir = document.getElementById("escribir");

function filtrar(filtro) {
  let visibles = 0;
  for (const persona of personas) {
    const atiende = !filtro || persona.dataset.atiende.split(" ").includes(filtro);
    persona.hidden = !atiende;
    if (atiende) visibles++;
  }
  for (const opcion of opciones) {
    if (opcion.dataset.filtro === filtro) opcion.setAttribute("aria-current", "true");
    else opcion.removeAttribute("aria-current");
  }

  const grupo = GRUPOS[filtro];
  estado.textContent = grupo
    ? `Mostrando ${visibles} ${visibles === 1 ? "profesional que atiende" : "profesionales que atienden"} a ${grupo.nombre}.`
    : `Mostrando a las ${personas.length} personas del equipo.`;
  verTodo.hidden = !grupo;

  const url = new URL(escribir.href);
  url.searchParams.set("text", grupo ? grupo.mensaje : MENSAJE_GENERAL);
  escribir.href = url;
}

for (const opcion of opciones) {
  // El enlace sigue bajando al equipo; aquí solo se filtra.
  opcion.addEventListener("click", () => filtrar(opcion.dataset.filtro));
}
verTodo.addEventListener("click", () => filtrar(null));

// Cuántas personas atienden cada caso, al lado de cada opción.
for (const cuenta of document.querySelectorAll("[data-cuenta]")) {
  const n = [...personas].filter((p) => p.dataset.atiende.split(" ").includes(cuenta.dataset.cuenta)).length;
  cuenta.textContent = `${n} ${n === 1 ? "profesional" : "profesionales"}`;
}

// Enredadera de la portada: un solo dibujo que pasa por detrás de cada flor y del botón de WhatsApp.
// Se traza aquí a partir de dónde quedaron las flores en pantalla, así sirve igual en computador y en
// celular y no hay tramos que calzar. Sin JavaScript la portada queda sin enredadera.
const SVG_NS = "http://www.w3.org/2000/svg";
const PASO_HOJA = 32; // píxeles de tallo entre un brote y el siguiente
const vid = document.querySelector(".vid");

function trazo(clase, d, transform) {
  const el = document.createElementNS(SVG_NS, "path");
  el.setAttribute("class", clase);
  el.setAttribute("d", d);
  if (transform) el.setAttribute("transform", transform);
  return el;
}

// Una hoja de largo l con su nervio, acostada sobre el eje x. Misma forma que el follaje de los costados.
function hoja(l, clara, transform) {
  const w = l * 0.32;
  const g = document.createElementNS(SVG_NS, "g");
  g.setAttribute("transform", transform);
  g.append(
    trazo(
      clara ? "vid-hoja clara" : "vid-hoja",
      `M0 0C${l * 0.25} ${-w} ${l * 0.75} ${-w * 0.85} ${l} 0C${l * 0.75} ${w * 0.85} ${l * 0.25} ${w} 0 0Z`,
    ),
    trazo("vid-nervio", `M3 0L${l * 0.8} 0`),
  );
  return g;
}

function dibujarVid() {
  const atlas = vid.parentElement;
  const base = atlas.getBoundingClientRect();
  const caja = (el) => {
    const r = el.getBoundingClientRect();
    return { x0: r.left - base.left, y0: r.top - base.top, x1: r.right - base.left, y1: r.bottom - base.top };
  };
  const centro = (c) => ({ x: (c.x0 + c.x1) / 2, y: (c.y0 + c.y1) / 2 });

  const lista = caja(atlas.querySelector(".enredadera"));
  const flores = [...atlas.querySelectorAll(".medallon")].map((m) => centro(caja(m)));
  const boton = caja(escribir);
  if (!flores.length || !base.width) return;

  // En celular todo baja por el eje de las flores; en computador nace y termina al centro.
  const angosto = matchMedia("(max-width: 40rem)").matches;
  const eje = angosto ? flores[0].x : centro(lista).x;
  const guia = [
    { x: eje, y: lista.y0 - 12 },
    ...flores,
    { x: angosto ? eje : centro(boton).x, y: centro(boton).y },
    { x: eje + (angosto ? 0 : 12), y: Math.min(boton.y1 + 72, base.height - 14) },
  ];

  // Ni el tallo, ni las hojas, ni las ramitas pasan sobre los textos o el botón.
  const prohibido = [...atlas.querySelectorAll(".rama-texto")].map(caja).concat(boton);
  const libre = (x, y) => !prohibido.some((c) => x > c.x0 - 8 && x < c.x1 + 8 && y > c.y0 - 8 && y < c.y1 + 8);

  // Entre dos puntos de la guía el tallo no va recto: serpentea. En los tramos largos hace una S
  // (hacia el lado que no tape un texto) y en los que bajan casi rectos, un vaivén.
  const puntos = [guia[0]];
  for (let i = 1; i < guia.length; i++) {
    const a = guia[i - 1];
    const b = guia[i];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const tramo = Math.hypot(dx, dy);
    if (Math.abs(dx) >= 60 && tramo > 150) {
      const onda = Math.min(34, tramo * 0.11);
      const curva = (signo) =>
        [1 / 3, 2 / 3].map((t, k) => ({
          x: a.x + dx * t - (dy / tramo) * onda * signo * (k ? -1 : 1),
          y: a.y + dy * t + (dx / tramo) * onda * signo * (k ? -1 : 1),
        }));
      let ese = curva(i % 2 ? 1 : -1);
      if (!ese.every((p) => libre(p.x, p.y))) ese = curva(i % 2 ? -1 : 1);
      puntos.push(...ese);
    } else if (Math.abs(dx) < 60 && dy > 70) {
      puntos.push({ x: (a.x + b.x) / 2 + (i % 2 ? 14 : -14), y: (a.y + b.y) / 2 });
    }
    puntos.push(b);
  }

  // Curva suave que pasa por todos los puntos (Catmull-Rom llevada a Bézier).
  let d = `M${puntos[0].x} ${puntos[0].y}`;
  for (let i = 0; i < puntos.length - 1; i++) {
    const p0 = puntos[Math.max(i - 1, 0)];
    const p1 = puntos[i];
    const p2 = puntos[i + 1];
    const p3 = puntos[Math.min(i + 2, puntos.length - 1)];
    d += `C${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6} ${p2.x} ${p2.y}`;
  }

  vid.replaceChildren();
  const tallo = trazo("vid-tallo", d);
  vid.append(tallo);
  const largo = tallo.getTotalLength();
  // Punto del tallo a s píxeles del inicio, con su dirección (ux, uy) y su ángulo en grados.
  const en = (s) => {
    const p = tallo.getPointAtLength(s);
    const q = tallo.getPointAtLength(Math.min(s + 1, largo));
    const r = tallo.getPointAtLength(Math.max(s - 1, 0));
    const n = Math.hypot(q.x - r.x, q.y - r.y) || 1;
    const ux = (q.x - r.x) / n;
    const uy = (q.y - r.y) / n;
    return { x: p.x, y: p.y, ux, uy, grados: (Math.atan2(uy, ux) * 180) / Math.PI };
  };

  // La hebra fina que se enrosca alrededor del tallo: es lo que la hace enredadera.
  let hebra = "";
  for (let s = 8; s < largo - 28; s += 4) {
    const p = en(s);
    const lejos = 7 * Math.sin(s / 14);
    hebra += `${hebra ? "L" : "M"}${(p.x - p.uy * lejos).toFixed(1)} ${(p.y + p.ux * lejos).toFixed(1)}`;
  }
  vid.append(trazo("vid-hebra", hebra));

  // El rulo con que nace y la hoja con que termina.
  const inicio = en(0);
  vid.append(
    trazo(
      "vid-tallo",
      "M0 0C-14 0 -22 -10 -14 -16C-8 -20 -2 -12 -9 -9",
      `translate(${inicio.x} ${inicio.y}) rotate(${inicio.grados})`,
    ),
  );
  const punta = en(largo);
  vid.append(hoja(24, false, `translate(${punta.x} ${punta.y}) rotate(${punta.grados})`));

  let i = 0;
  for (let s = PASO_HOJA; s < largo - 18; s += PASO_HOJA) {
    i++;
    const p = en(s);
    const esRamita = i % 7 === 3;
    const alcance = esRamita ? 54 : 30;
    const giro = esRamita ? 62 : 52 + 10 * Math.sin(i * 1.7);
    // Prueba un lado y, si cae sobre un texto, el otro; si ninguno sirve, ese brote no va.
    let lado = i % 2 ? 1 : -1;
    let grados;
    let cabe = false;
    for (let intento = 0; intento < 2 && !cabe; intento++) {
      if (intento) lado = -lado;
      grados = p.grados + lado * giro;
      const rad = (grados * Math.PI) / 180;
      cabe = libre(p.x + alcance * Math.cos(rad), p.y + alcance * Math.sin(rad));
    }
    if (!cabe) continue;
    const lugar = `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${grados.toFixed(1)})`;

    if (esRamita) {
      // Una ramita corta con cuatro hojas chicas, como las del follaje de los costados.
      const ramita = document.createElementNS(SVG_NS, "g");
      ramita.setAttribute("transform", `${lugar} scale(1 ${lado})`);
      ramita.append(
        trazo("vid-ramita", "M0 0Q18 -7 40 0"),
        hoja(13, true, "translate(11 -3.5) rotate(-48)"),
        hoja(14, false, "translate(21 -4.5) rotate(44)"),
        hoja(12, true, "translate(31 -3) rotate(-42)"),
        hoja(14, false, "translate(40 0) rotate(8)"),
      );
      vid.append(ramita);
    } else if (i % 5 === 0) {
      vid.append(trazo("vid-zarcillo", "M0 0C7 -9 19 -8 17 0C16 6 8 4 10 -1", `${lugar} scale(1 ${lado})`));
    } else {
      vid.append(hoja(20 + 11 * Math.abs(Math.sin(i * 2.3 + 1)), i % 3 === 0, lugar));
    }
  }
}

if (vid && "ResizeObserver" in window) {
  // Corre al cargar y cada vez que la portada cambia de tamaño (ancho de ventana, giro del celular, fuentes).
  new ResizeObserver(dibujarVid).observe(vid.parentElement);
  document.fonts?.ready.then(dibujarVid);
}
