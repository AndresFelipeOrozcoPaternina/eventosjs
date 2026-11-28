// Al escribir, revisar la longitud y actualizar la ayuda.
const clave = document.getElementById("clave");
const ayuda = document.getElementById("ayuda");
clave.addEventListener("input", function () {
  if (clave.value.length < 6) {
    ayuda.textContent = "Contraseña muy corta.";
    ayuda.style.color = "red";
  } else if (clave.value.length < 10) {
    ayuda.textContent = "Contraseña aceptable.";
    ayuda.style.color = "#806000";
  } else {
   ayuda.textContent = "Contraseña fuerte.";
    ayuda.style.color = "green";
  }
});