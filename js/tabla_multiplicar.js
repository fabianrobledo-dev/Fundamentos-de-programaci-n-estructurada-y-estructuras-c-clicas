function generarTabla() {
  const numero = document.getElementById("numero").value;
  const tabla = document.getElementById("tabla");
  tabla.innerHTML = "";

  if (numero === "" || isNaN(numero)) {
    alert("⚠️ Por favor ingresa un número válido.");
    return;
  }

  tabla.innerHTML = `
    <thead>
      <tr><th>Operación</th><th>Resultado</th></tr>
    </thead>
  `;

  for (let i = 1; i <= 10; i++) {
    let fila = `<tr><td>${numero} x ${i}</td><td>${numero * i}</td></tr>`;
    tabla.innerHTML += fila;
  }
}

function calcularOperacion() {
  const operacion = document.getElementById("operacion").value.trim();
  const resultadoDiv = document.getElementById("resultado");

  try {
    if (!/^\d+\s*[\*\+\-\/]\s*\d+$/.test(operacion)) {
      alert("⚠️ Por favor ingresa una operación válida (Ejemplo: 4*5).");
      resultadoDiv.innerHTML = "<span class='error'>Operación inválida</span>";
      return;
    }

    const resultado = eval(operacion);
    resultadoDiv.textContent = `Resultado: ${resultado}`;
  } catch (error) {
    alert("❌ Error al calcular la operación.");
    resultadoDiv.innerHTML = "<span class='error'>Error en cálculo</span>";
  }
}

function volverAtras() {
  window.location.href = "index.html";
}
