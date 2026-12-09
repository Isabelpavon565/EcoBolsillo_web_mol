// 1. Calcular ahorro mensual y proyección a 12 meses
const ingresoInput = document.getElementById("ingresoMensual");
const porcentajeInput = document.getElementById("porcentajeAhorro");
const btnCalcular = document.getElementById("btnCalcular");
const btnLimpiar = document.getElementById("btnLimpiar");
const resultadoAhorro = document.getElementById("resultadoAhorro");

btnCalcular.addEventListener("click", () => {
  const ingreso = parseFloat(ingresoInput.value);
  const porcentaje = parseFloat(porcentajeInput.value);

  if (isNaN(ingreso) || ingreso <= 0 || isNaN(porcentaje) || porcentaje <= 0 || porcentaje > 100) {
    resultadoAhorro.style.color = "#b91c1c";
    resultadoAhorro.textContent =
      "Ingresa un ingreso mayor a 0 y un porcentaje entre 1 y 100.";
    return;
  }

  const ahorroMensual = (ingreso * porcentaje) / 100;
  const ahorroAnual = ahorroMensual * 12;

  resultadoAhorro.style.color = "#0f766e";
  resultadoAhorro.textContent = `Ahorro mensual: $${ahorroMensual.toFixed(
    2
  )} | En 12 meses: $${ahorroAnual.toFixed(2)}.`;
});

// 2. Limpiar campos y resultado del simulador
btnLimpiar.addEventListener("click", () => {
  ingresoInput.value = "";
  porcentajeInput.value = "";
  resultadoAhorro.textContent = "";
});

// 3. Validar formulario de contacto
const formContacto = document.getElementById("formContacto");
const nombreInput = document.getElementById("nombreUsuario");
const correoInput = document.getElementById("correoUsuario");
const mensajeFormulario = document.getElementById("mensajeFormulario");

formContacto.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = nombreInput.value.trim();
  const correo = correoInput.value.trim();

  if (nombre === "" || !correo.includes("@") || !correo.includes(".")) {
    mensajeFormulario.style.color = "#b91c1c";
    mensajeFormulario.textContent = "Escribe tu nombre y un correo electrónico válido.";
    return;
  }

  mensajeFormulario.style.color = "#0f766e";
  mensajeFormulario.textContent = `¡Gracias, ${nombre}! Tu mensaje fue registrado.`;
  formContacto.reset();
});