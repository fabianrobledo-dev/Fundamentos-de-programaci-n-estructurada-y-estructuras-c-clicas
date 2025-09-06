function mostrarFormulario(figura) {
  document.querySelectorAll(".form").forEach(f => f.classList.add("oculto"));
  document.getElementById(figura).classList.remove("oculto");
}

// Rectángulo
function calcularRectangulo() {
  const ancho = parseFloat(document.getElementById("ancho").value);
  const alto = parseFloat(document.getElementById("alto").value);

  if (isNaN(ancho) || isNaN(alto) || ancho <= 0 || alto <= 0) {
    alert("Por favor ingrese valores válidos");
    return;
  }

  const area = ancho * alto;
  document.getElementById("resultado-rectangulo").innerText = "Área: " + area;
}

// Círculo
function calcularCirculo() {
  const radio = parseFloat(document.getElementById("radio").value);

  if (isNaN(radio) || radio <= 0) {
    alert("Ingrese un radio válido");
    return;
  }

  const area = Math.PI * Math.pow(radio, 2);
  document.getElementById("resultado-circulo").innerText = "Área: " + area.toFixed(2);
}

// Triángulo
function calcularTriangulo() {
  const base = parseFloat(document.getElementById("base").value);
  const altura = parseFloat(document.getElementById("altura").value);

  if (isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0) {
    alert("Ingrese valores válidos");
    return;
  }

  const area = (base * altura) / 2;
  document.getElementById("resultado-triangulo").innerText = "Área: " + area;
}

function volverAtras() {
  window.location.href = "index.html";
}
