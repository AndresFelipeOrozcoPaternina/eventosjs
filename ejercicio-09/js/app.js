// Al escribir, actualizar el nombre, la profesión o la foto.
const nombre = document.getElementById("nombre");
const profesion = document.getElementById("profesion");
const foto = document.getElementById("foto");
const imagen = document.getElementById("imagen");
nombre.addEventListener("input", function () {
  document.getElementById("vista-nombre").textContent = nombre.value || "Tu nombre";
});
profesion.addEventListener("input", function () {
  document.getElementById("vista-profesion").textContent = profesion.value || "Tu profesión";
});
foto.addEventListener("input", function () {
  document.getElementById("aviso").textContent = "";
  if (foto.value.trim() === "") {
    imagen.src = "perfil.svg";
  } else if (foto.validity.valid && (foto.value.startsWith("https://") || foto.value.startsWith("http://"))) {
    imagen.src = foto.value;
  } else {
    document.getElementById("aviso").textContent = "Escribe una URL que empiece por http:// o https://.";
  }
});
imagen.addEventListener("error", function () {
  imagen.src = "perfil.svg";
  document.getElementById("aviso").textContent = "No se pudo cargar esa imagen.";
});
