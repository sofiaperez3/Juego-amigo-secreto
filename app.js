// Array donde se guardarán los nombres
let amigos = [];

// Función para agregar un amigo
function agregarAmigo() {
    let input = document.getElementById('amigo');
    let nombre = input.value.trim();

    // Validar si está vacío
    if (nombre === "") {
        alert("⚠️ Debes ingresar un nombre válido");
        return;
    }

    // Agregar al array
    amigos.push(nombre);

    // Mostrar lista
    mostrarLista();

    // Limpiar input
    limpiarTexto();
}

// Mostrar lista en pantalla
function mostrarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ""; 

    amigos.forEach(function(amigo) {
        let li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Limpiar el input
function limpiarTexto() {
    document.getElementById('amigo').value = '';
}

// Sortear amigo secreto
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("⚠️ Primero debes agregar al menos un nombre");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSecreto = amigos[indiceAleatorio];

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `🎉 El amigo secreto sorteado es: <strong>${amigoSecreto}</strong>`;
}
