// Al hacer clic, validar los datos y calcular el IMC.
document.getElementById("calcular").addEventListener("click", function () {
  const peso = Number(document.getElementById("peso").value);
  const estatura = Number(document.getElementById("estatura").value);
  const resultado = document.getElementById("resultado");
  if (!Number.isFinite(peso) || peso <= 0) {
    resultado.textContent = "Completa el peso con un número mayor que cero.";
  } else if (!Number.isFinite(estatura) || estatura <= 0) {
    resultado.textContent = "Completa la estatura con un número mayor que cero.";
  } else {
    const imc = peso / (estatura * estatura);
    resultado.textContent = "Tu IMC es " + imc.toFixed(2);
  }
});