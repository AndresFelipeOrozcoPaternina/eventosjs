let pendientes = 0;
const lista = document.getElementById("lista");
const filtro = document.getElementById("filtro");
function filtrar() {
  const tareas = lista.children;
  for (let i = 0; i < tareas.length; i++) {
    const completada = tareas[i].classList.contains("completada");
    tareas[i].hidden = (filtro.value === "pendientes" && completada) || (filtro.value === "completadas" && !completada);
  }
}
filtro.addEventListener("change", filtrar);
document.getElementById("agregar").addEventListener("click", function () {
  const entrada = document.getElementById("tarea");
  if (entrada.value.trim() === "") {
    document.getElementById("aviso").textContent = "Escribe una tarea.";
    return;
  }
  const tarea = document.createElement("li");
  const texto = document.createElement("span");
  texto.textContent = entrada.value.trim() + " - Prioridad: " + document.getElementById("prioridad").value + " ";
  const completar = document.createElement("button");
  completar.textContent = "Completar";
  const eliminar = document.createElement("button");
  eliminar.textContent = "Eliminar";
  tarea.appendChild(texto);
  tarea.appendChild(completar);
  tarea.appendChild(eliminar);
  lista.appendChild(tarea);
  pendientes++;
  document.getElementById("pendientes").textContent = pendientes;
  completar.addEventListener("click", function () {
    tarea.classList.add("completada");
    completar.disabled = true;
    pendientes--;
    document.getElementById("pendientes").textContent = pendientes;
    filtrar();
  });
  eliminar.addEventListener("click", function () {
    if (!tarea.classList.contains("completada")) {
      pendientes--;
    }
    tarea.remove();
    document.getElementById("pendientes").textContent = pendientes;
    document.getElementById("ayuda").textContent = "";
  });
  tarea.addEventListener("mouseenter", function () {
    document.getElementById("ayuda").textContent = "Puedes completar o eliminar esta tarea.";
  });
  tarea.addEventListener("mouseleave", function () {
    document.getElementById("ayuda").textContent = "";
  });
  entrada.value = "";
  entrada.focus();
  document.getElementById("aviso").textContent = "";
  filtrar();
});
