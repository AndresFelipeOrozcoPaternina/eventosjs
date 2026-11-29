let total = 0;
const presupuesto = document.getElementById("presupuesto");
function actualizar() {
  const inicial = Number(presupuesto.value);
  const restante = inicial - total;
  document.getElementById("inicial").textContent = inicial.toFixed(2);
  document.getElementById("total").textContent = total.toFixed(2);
  document.getElementById("restante").textContent = restante.toFixed(2);
  document.getElementById("restante").style.color = restante < 0 ? "red" : "black";
  document.getElementById("advertencia").textContent = restante < 0 ? "Has superado tu presupuesto." : "";
}
presupuesto.addEventListener("input", function () {
  if (presupuesto.value !== "" && Number.isFinite(Number(presupuesto.value)) && Number(presupuesto.value) >= 0) {
    actualizar();
    document.getElementById("aviso").textContent = "";
  } else {
    document.getElementById("aviso").textContent = "Completa un presupuesto valido, mayor o igual a cero.";
  }
});
document.getElementById("agregar").addEventListener("click", function () {
  const nombre = document.getElementById("nombre");
  const valor = document.getElementById("valor");
  const aviso = document.getElementById("aviso");
  if (presupuesto.value === "" || !Number.isFinite(Number(presupuesto.value)) || Number(presupuesto.value) < 0) {
    aviso.textContent = "Completa un presupuesto valido, mayor o igual a cero.";
    return;
  }
  if (nombre.value.trim() === "" || valor.value === "" || !Number.isFinite(Number(valor.value)) || Number(valor.value) <= 0) {
    aviso.textContent = "Escribe el nombre y un valor del gasto mayor que cero.";
    return;
  }
  const gasto = document.createElement("li");
  gasto.textContent = nombre.value.trim() + ": " + Number(valor.value).toFixed(2);
  document.getElementById("gastos").appendChild(gasto);
  total = total + Number(valor.value);
  actualizar();
  aviso.textContent = "";
  nombre.value = "";
  valor.value = "";
  nombre.focus();
});
