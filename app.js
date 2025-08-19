// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = []; // Array para almacenar los nombres

function agregarAmigo() {
    // Obtener el valor del input como texto (no como número)
    let nombreAgregar = document.getElementById('amigo').value.trim().toUpperCase();

    // Validar que no este vacio
    if (!nombreAgregar) {
        alert("El campo no puede estar vacío");
        return;
    } 
    ///Tomo los nombres de mi array y los convierto a minuscula para poderlos comparar sin importar como los escriban
    else if (listaAmigos.some(nombre => nombre.toLowerCase() === nombreAgregar.toLowerCase())) {
        alert(`${nombreAgregar} ya está en la lista`);
        document.getElementById('amigo').focus(); 
        return;
    }
    else {
        //Si todo es válido, agregar y limpiar
        listaAmigos.push(nombreAgregar);
        document.getElementById('amigo').value = ""; 
        mostrarAmigos();
    }
    // Mostrar la lista en consola (para verificar)
    console.log(listaAmigos);
}

// Función para mostrar los amigos en el HTML
function mostrarAmigos() {
    const listaHTML = document.getElementById('listaAmigos');
    
    // Limpia la lista antes de volver a generar (para evitar duplicados)
    listaHTML.innerHTML = "";

    // Recorre el array y agrega cada nombre como un <li>
    listaAmigos.forEach(amigo => {
          const li = document.createElement("li");
        li.textContent = amigo;
        listaHTML.appendChild(li);
    });
}

function sortearAmigo() {
    // Validar que hay nombres en la lista
    if (listaAmigos.length ===0) {
        alert("T.T La lista está vacía. Agrega un minimo de dos amigos primero.");
        return;
    }

    // Seleccionar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const ganador = listaAmigos[indiceAleatorio];

    // Mostrar el resultado (en el elemento con id="resultado")
    const resultadoHTML = document.getElementById('resultado');
    resultadoHTML.innerHTML = `
        <li class="ganador">
            <span>¡El ganador es: <strong>${ganador}</strong>!</span>
        </li>
    `;

  // Limpiar la lista después del sorteo 
    listaAmigos = []; // Vacía el array
    mostrarAmigos(); // Actualiza la lista visual en el HTML
}