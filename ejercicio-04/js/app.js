// Al seleccionar un color, cambiar el fondo de la tarjeta.
const color = document.getElementById("color");
color.addEventListener("change", function () {
  document.getElementById("tarjeta").style.backgroundColor = color.value;
});
