const inputNuevaTarea = document.getElementById("nuevaTarea");
const botonAgregar = document.getElementById("agregarTarea");
const spanListaTareas = document.getElementById("listaTareas");
const spanCorrelativo = document.getElementById("correlativo");
const spanTotalTareas = document.getElementById("totalTareas");
const spanTareasRealizadas = document.getElementById("tareasRealizadas");

const tareas = [];

function actualizarTareasRealizadas() {
    const totalRealizadas = tareas.filter((tarea) => tarea.realizada).length;
    spanTareasRealizadas.textContent = totalRealizadas;
}

function renderTareas() {
    spanListaTareas.innerHTML = "";
    spanCorrelativo.innerHTML = "";

    tareas.forEach((tarea, indice) => {
        const itemCorrelativo = document.createElement("span");
        itemCorrelativo.className = "correlativo-item";
        itemCorrelativo.textContent = indice;

        const itemTarea = document.createElement("div");
        itemTarea.className = "tarea-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarea.realizada;
        checkbox.addEventListener("change", () => {
            tarea.realizada = checkbox.checked;
            actualizarTareasRealizadas();
        });

        const textoTarea = document.createElement("span");
        textoTarea.className = "texto-tarea";
        textoTarea.textContent = tarea.texto;

        const botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.className = "boton-eliminar";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", () => {
            tareas.splice(indice, 1);
            renderTareas();
        });

        spanCorrelativo.appendChild(itemCorrelativo);
        itemTarea.appendChild(checkbox);
        itemTarea.appendChild(textoTarea);
        itemTarea.appendChild(botonEliminar);
        spanListaTareas.appendChild(itemTarea);
    });

    spanTotalTareas.textContent = tareas.length;
    actualizarTareasRealizadas();
}

function agregarTarea() {
    const nuevaTarea = inputNuevaTarea.value.trim();

    if (nuevaTarea === "") {
        inputNuevaTarea.focus();
        return;
    }

    tareas.push({
        texto: nuevaTarea,
        realizada: false
    });

    renderTareas();
    inputNuevaTarea.value = "";
    inputNuevaTarea.focus();
}

botonAgregar.addEventListener("click", agregarTarea);


renderTareas();
