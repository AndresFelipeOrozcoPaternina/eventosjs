// Al generar, borrar la tabla anterior y crear diez filas.
document.getElementById("generar").addEventListener("click", function () {
  const entrada = document.getElementById("numero").value;
  const tabla = document.getElementById("tabla");
  tabla.textContent = "";
  if (entrada === "" || !Number.isFinite(Number(entrada))) {
    document.getElementById("aviso").textContent = "Escribe un número válido.";
    return;
  }
  document.getElementById("aviso").textContent = "";
  const numero = Number(entrada);
  for (let i = 1; i <= 10; i++) {
    const fila = document.createElement("tr");
    const operacion = document.createElement("td");
    const resultado = document.createElement("td");
    operacion.textContent = numero + " × " + i;
    resultado.textContent = numero * i;
    fila.appendChild(operacion);
    fila.appendChild(resultado);
    tabla.appendChild(fila);
  }
});
