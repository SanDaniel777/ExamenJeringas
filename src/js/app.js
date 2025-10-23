const form = document.getElementById("taskForm");
const tituloInput = document.getElementById("titulo");
const fechaInput = document.getElementById("fecha");
const prioridadSelect = document.getElementById("prioridad");
const listaTareas = document.getElementById("tareas");
const mensaje = document.getElementById("mensaje");

document.addEventListener("DOMContentLoaded", cargarTareas);
