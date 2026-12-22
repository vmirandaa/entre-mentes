// Tarjetas de la portada: elegir para quién es la ayuda filtra el equipo y prepara el mensaje de WhatsApp.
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
verTodo.addEventListener("click", () => {
  filtrar(null);
  // El botón se oculta al pulsarlo: el foco pasa al primer filtro para no quedar en el vacío.
  document.querySelector(".filtro")?.focus();
});

// Cuántas personas atienden cada caso, al lado de cada opción.
for (const cuenta of document.querySelectorAll("[data-cuenta]")) {
  const n = [...personas].filter((p) => p.dataset.atiende.split(" ").includes(cuenta.dataset.cuenta)).length;
  cuenta.textContent = `${n} ${n === 1 ? "profesional" : "profesionales"}`;
}
