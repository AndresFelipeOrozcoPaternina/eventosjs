const miniaturas = document.querySelectorAll(".miniatura");
for (let i = 0; i < miniaturas.length; i++) {
  miniaturas[i].addEventListener("click", function () {
    document.getElementById("principal").src = "imagenes/" + miniaturas[i].dataset.imagen + ".svg";
    document.getElementById("principal").alt = miniaturas[i].dataset.titulo;
    document.getElementById("titulo").textContent = miniaturas[i].dataset.titulo;
    for (let j = 0; j < miniaturas.length; j++) {
      miniaturas[j].classList.remove("activa");
    }
   miniaturas[i].classList.add("activa");
  });
}
