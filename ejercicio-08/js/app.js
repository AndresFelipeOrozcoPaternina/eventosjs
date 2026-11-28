const producto = document.getElementById("producto");
document.getElementById("agregar").addEventListener("click", function () {
  if (producto.value.trim() === "") {
    document.getElementById("aviso").textContent = "Escribe un producto.";
    return;
  }
  const elemento = document.createElement("li");
  elemento.textContent = producto.value.trim();
  document.getElementById("lista").appendChild(elemento);
   producto.value = "";
  producto.focus();
  document.getElementById("aviso").textContent = "";
});