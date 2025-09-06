function calcularNotaFinal() {
  const n1 = parseFloat(document.getElementById("nota1").value);
  const n2 = parseFloat(document.getElementById("nota2").value);
  const n3 = parseFloat(document.getElementById("nota3").value);
  const resultadoDiv = document.getElementById("resultado");

  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    alert("⚠️ Por favor ingresa todas las notas.");
    return;
  }

  if (n1 < 0 || n1 > 5 || n2 < 0 || n2 > 5 || n3 < 0 || n3 > 5) {
    alert("⚠️ Las notas deben estar entre 0 y 5.");
    return;
  }

  const promedio = ((n1 + n2 + n3) / 3).toFixed(2);

  let mensaje = `Tu nota final es: ${promedio} `;
  if (promedio >= 3) {
    mensaje += "✅ ¡Aprobaste!";
    resultadoDiv.style.color = "green";
  } else {
    mensaje += "❌ Reprobaste.";
    resultadoDiv.style.color = "red";
  }

  resultadoDiv.textContent = mensaje;
}

function volverAtras() {
  window.location.href = "index.html";
}
