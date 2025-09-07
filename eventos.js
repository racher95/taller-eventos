// Archivo eventos.js
// Manejador de eventos para el div y botón con solución a propagación

document.addEventListener("DOMContentLoaded", function () {
  // Obtener el div y el botón
  const miDiv = document.getElementById("miDiv");
  const miBoton = document.getElementById("miBoton");

  // Event listener para el div
  miDiv.addEventListener("click", function () {
    alert("Hola! Soy el div");
  });

  // Event listener para el botón con stopPropagation
  miBoton.addEventListener("click", function (event) {
    event.stopPropagation(); // Evita que el evento se propague al div
    alert("Hola!");
  });
});
