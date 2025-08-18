 // 1. Array para almacenar los nombres de amigos
let amigos = [];
// 2. Función para agregar un amigo
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    amigos.push(nombre);
    input.value = ""; // Limpiar el campo de entrada
    actualizarLista(); // Actualizar la lista en pantalla
}

