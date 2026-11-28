
const tarea = document.getElementById("tarea");
tarea.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    if (tarea.value.trim() === "") {
      document.getElementById("resultado").textContent = "Escribe una tarea";
      return;
    }
   document.getElementById("resultado").textContent = "Nueva tarea: " + tarea.value.trim();
    tarea.value = "";
  }
});