// Al enviar, impedir la recarga y validar cada campo.
document.getElementById("registro").addEventListener("submit", function (evento) {
  evento.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const edad = document.getElementById("edad").value;
  let valido = true;
  document.getElementById("error-nombre").textContent = "";
  document.getElementById("error-correo").textContent = "";
  document.getElementById("error-edad").textContent = "";
  document.getElementById("resultado").textContent = "";
  if (nombre === "") {
    document.getElementById("error-nombre").textContent = "Escribe tu nombre.";
    valido = false;
  }
  if (!correo.includes("@")) {
    document.getElementById("error-correo").textContent = "Escribe un correo válido que incluya @.";
    valido = false;
  }
  if (edad === "" || !Number.isInteger(Number(edad)) || Number(edad) < 18) {
    document.getElementById("error-edad").textContent = "Escribe una edad entera mayor o igual a 18.";
    valido = false;
  }
  if (valido) {
   document.getElementById("resultado").textContent = "Registro completado correctamente.";
  }
});
