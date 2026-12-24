// Tarjetas de la portada: elegir para quién es la ayuda filtra el equipo.
// Sin JavaScript las opciones solo bajan al equipo, que se ve completo.

const GRUPOS = { adultos: "adultos", ninos: "niños y adolescentes" };

const opciones = document.querySelectorAll("[data-filtro]");
const personas = document.querySelectorAll("[data-atiende]");
const estado = document.getElementById("estado-equipo");
const verTodo = document.getElementById("ver-todo");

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
    ? `Mostrando ${visibles} ${visibles === 1 ? "profesional que atiende" : "profesionales que atienden"} a ${grupo}.`
    : `Mostrando a las ${personas.length} personas del equipo.`;
  verTodo.hidden = !grupo;
}

for (const opcion of opciones) {
  // Las tarjetas bajan al equipo como enlace. Los filtros ya están ahí: se baja sin navegar, para no perder el foco.
  opcion.addEventListener("click", (evento) => {
    filtrar(opcion.dataset.filtro);
    if (opcion.matches(".filtro")) {
      evento.preventDefault();
      document.getElementById("equipo").scrollIntoView();
    }
  });
}
verTodo.addEventListener("click", () => {
  filtrar(null);
  // El botón se oculta al pulsarlo: el foco pasa al primer filtro para no quedar en el vacío.
  document.querySelector(".filtro")?.focus();
});

// Al cargar, los números salen del equipo que hay en la página: los del HTML son para quien no tiene JavaScript.
filtrar(null);
for (const cuenta of document.querySelectorAll("[data-cuenta]")) {
  const n = [...personas].filter((p) => p.dataset.atiende.split(" ").includes(cuenta.dataset.cuenta)).length;
  cuenta.textContent = `${n} ${n === 1 ? "profesional" : "profesionales"}`;
}

// Desplazamiento suave recién con la página cargada (ver scss/_base.scss).
addEventListener("load", () => document.documentElement.classList.add("suave"));
