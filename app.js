let amigos = [];


//funcion para agregar un amigo a la lista.
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre === ""){
        alert("Por favor, escribe un nombre valido");
        return;
    }

    amigos.push(nombre);
    input.value = "";
    mostrarLista();
}    


//funcion para agregar lista en la pantalla 
function mostrarLista() {
    let listaHTML = document.getElementById("listaAmigos");
    listaHTML.innerHTML = "";


    amigos.forEach(function(nombre) {
        let li = document.createElement("li");
        li.textContent = nombre;
        listaHTML.appendChild(li);
    });

}
//funcion limpiar lista luego de sortear
    function limpiarLista() {
    document.getElementById('listaAmigos').innerHTML = '';

    }

//funcion para sortear un amigo secreto y borrar al final
    function sortearAmigo() {
        if (amigos.length === 0) {
            alert("No hay nombres para sortear.");
            return;
    }

    let indiceAleatorio = Math.floor(Math.random() *amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    let resultadoHTML = document.getElementById("resultado");
    resultadoHTML.innerHTML = `<li> 🎉 El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
    limpiarLista();
    
    }