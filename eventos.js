// Archivo eventos.js
// Manejador de eventos para el div

document.addEventListener('DOMContentLoaded', function() {
    // Obtener el div y agregar el event listener
    const miDiv = document.getElementById('miDiv');
    
    miDiv.addEventListener('click', function() {
        alert('Hola! Soy el div');
    });
});
