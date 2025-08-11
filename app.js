let mensajeError = "El campo no puede estar vacio, ingrese un nombre valido";
let arrayAmigos = [];


function agregarAmigo() {
    let campoTexto = document.getElementById("amigo");
    let nombre = campoTexto.value;
    //si está vavcio el campo
    if (nombre === "") {
        alert(mensajeError);
    } 
    //registra el nombre
    else {
        let lista = document.getElementById("listaAmigos");
        lista.innerHTML += "<li>" + nombre + "</li>";
        campoTexto.value = ""; 
        
        //me muestra en la consola si si se estan gaurdadno los nombres en el array 
        arrayAmigos.push(nombre);
        console.log(arrayAmigos);
    }
}

function sortearAmigo(){
   //segun  la documentacion .legth nos dice la cantidad de elemntos que hay en la lista 
      if (arrayAmigos.length === 0) {
        alert("No hay amigos para sortear. Por favor, ingresa un nombre.");
        return;
    }

    //aqui creamos el numero aleatrrio dsel qui se sacara la lista
    let indiceAleatorio = Math.floor(Math.random() * arrayAmigos.length);

    //le decimos que dentro del array de amigos, busque el numero aleatorio
    let amigoSorteado = arrayAmigos[indiceAleatorio];

    
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "<li>  El amigo secreto es: " + amigoSorteado + "</li>";
}
