const form = document.getElementById("taskForm");
const tituloInput = document.getElementById("titulo");
const fechaInput = document.getElementById("fecha");
const prioridadSelect = document.getElementById("prioridad");
const listaTareas = document.getElementById("tareas");
const mensaje = document.getElementById("mensaje");

document.addEventListener("DOMContentLoaded", cargarTareas);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const titulo = tituloInput.value.trim();
  const fecha = fechaInput.value;
  const prioridad = prioridadSelect.value;

  if (!titulo || !fecha || !prioridad) {
    mostrarMensaje("Por favor completa todos los campos.", "error");
    return;
  }
   const nuevaTarea = {
    id: Date.now(),
    titulo,
    fecha,
    prioridad,
    completada: false
  };

  agregarTareaDOM(nuevaTarea);
  guardarTareaLocal(nuevaTarea);
  mostrarMensaje("¡Tarea añadida con éxito!", "exito");
  form.reset();
});

function agregarTareaDOM(tarea) {
  const li = document.createElement("li");
  li.className = tarea.completada ? "completada" : "";
  li.dataset.id = tarea.id;

   li.innerHTML = `
    <strong>${tarea.titulo}</strong> - 
    <em>${tarea.fecha}</em> - 
    <span>Prioridad: ${tarea.prioridad}</span>
    <button class="completar-btn">${tarea.completada ? "✔" : "Marcar completada"}</button>
  `;

  li.querySelector(".completar-btn").addEventListener("click", () => {
    tarea.completada = !tarea.completada;
    actualizarTareaLocal(tarea);
    li.classList.toggle("completada");
    li.querySelector(".completar-btn").textContent = tarea.completada ? "✔" : "Marcar completada";
  });

  listaTareas.appendChild(li);
}

function guardarTareaLocal(tarea) {
  const tareas = obtenerTareasLocal();
  tareas.push(tarea);
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function cargarTareas() {
  const tareas = obtenerTareasLocal();
  tareas.forEach(agregarTareaDOM);
}

function obtenerTareasLocal() {
  return JSON.parse(localStorage.getItem("tareas")) || [];
}

function actualizarTareaLocal(tareaActualizada) {
  const tareas = obtenerTareasLocal().map(t =>
    t.id === tareaActualizada.id ? tareaActualizada : t
  );
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function eliminarTarea(id) {
  const tareas = obtenerTareasLocal().filter(t => t.id !== id);
  localStorage.setItem("tareas", JSON.stringify(tareas));
}