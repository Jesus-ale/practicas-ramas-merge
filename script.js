// Esto agreag a la pantalla el valor de la calculadora
function agregar(valor) {
  document.getElementById("pantalla").value += valor;
}

// Esta accion borra el contenido de la pantalla
function borrar() {
  document.getElementById("pantalla").value = "";
}

// Esta accion calcula el resultado de la pantalla
function calcular() {
  const valorPantalla = document.getElementById("pantalla").value;
  const resultado = eval(valorPantalla);
  document.getElementById("pantalla").value = resultado;
}
