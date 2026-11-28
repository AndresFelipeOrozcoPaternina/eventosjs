// Al hacer clic, apagar las luces y encender la elegida.
const roja = document.getElementById("luz-roja");
const amarilla = document.getElementById("luz-amarilla");
const verde = document.getElementById("luz-verde");
const estado = document.getElementById("estado");
function apagar() {
  roja.style.backgroundColor = "#555";
  amarilla.style.backgroundColor = "#555";
  verde.style.backgroundColor = "#555";
}
document.getElementById("rojo").addEventListener("click", function () {
  apagar();
  roja.style.backgroundColor = "red";
  estado.textContent = "Detente";
});
document.getElementById("amarillo").addEventListener("click", function () {
  apagar();
  amarilla.style.backgroundColor = "yellow";
  estado.textContent = "Precaución";
});
document.getElementById("verde").addEventListener("click", function () {
  apagar();
  verde.style.backgroundColor = "lime";
  estado.textContent = "Puedes avanzar";
});
