// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = []

/* Captura el nombre del nuevo amigo ingresado por el usuario, verifica que no sea un campo vacio, 
y lo agrega a la lista de amigos
*/
function agregarAmigo() {
    let nuevo_amigo = document.getElementById("amigo").value;
    if (nuevo_amigo === "") {
        alert("Debes ingresar el nombre de un amigo");
    } else {
        amigos.push(nuevo_amigo);
        limpiarCaja();
        listarAmigos();
    }
    return;
}

// retorna la lista de amigos actualizada 

function listarAmigos() {
    limpiarElement("listaAmigos");
    let listaDeAmigos = "";

    for (let amigo in amigos) {
        listaDeAmigos = listaDeAmigos + "<li>" + amigos[amigo] + "</li>";
    }
    devolverObjetoElem("listaAmigos").innerHTML = listaDeAmigos;
    return;
}



function limpiarCaja() {
    document.getElementById('amigo').value = "";
    return;
}

/* Sortea el amigo secreto mediante el metodo math.random, que obtiene un numero entero tomando en
cuenta la longitud de la lista de amigos, y luego asociando el numero obtenido a un indice de la lista
para obtener un nombre de forma aleatoria
*/

function sortearAmigo() {
    limpiarElement("resultado");
    let indexAmigo = Math.floor(Math.random() * amigos.length - 1) + 1;
    let objListaResultado = devolverObjetoElem("resultado");
    objListaResultado.innerHTML = "Tu amigo secreto es: " + amigos[indexAmigo];
}



function limpiarElement(elementID) {
    devolverObjetoElem(elementID).innerHTML = "";
    return;
}
    


function devolverObjetoElem(elementID) {
    let objLista = document.getElementById(elementID);
    return objLista;
}