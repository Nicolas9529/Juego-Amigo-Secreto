// Juego del número secreto
// El usuario tiene que adivinar un número entre el 1 y el 10   
// El usuario tiene intentos limitados
// Definición de variables
let numeroSecreto = 0
let numeroDeIntentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

//Creación de funciones
//Asignar texto a un elemento HTML cada vez que se llame a la función
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
//verifica si el usuario acertó el número secreto
function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroSecreto===numeroDeUsuario);
    console.log(`numero de intentos: ${numeroDeIntentos}`);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${numeroDeIntentos} ${(numeroDeIntentos===1) ? 'intento.' : 'intentos.'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        //el usuario no acertó el número secreto
    } else{
        if (numeroSecreto > numeroDeUsuario){
            asignarTextoElemento('p', 'El número secreto es mayor');
        } else{
            asignarTextoElemento('p', 'El número secreto es menor');
        }
        numeroDeIntentos++;
        limpiarCaja();
    }
    return;
}
//Borra el valor del input
function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
    return;
}
//Codiciones iniciales
function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Escribe un número entre en 1 y el ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    //Reiniciar el contador de intentos
    numeroDeIntentos = 1;
    //Deshabilitar el botón de reiniciar
    return;
}
//Empezar el juego nuevamente
function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //Volver a colocar los mensajes iniciales
    codicionesIniciales();
    //Deshabilitar el botón de reiniciar
    document.querySelector('#reiniciar').setAttribute('disabled', true);
    return;
    
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
     //si el ya se generaros todos los números posibles, salir de la función
    if (listaNumerosSorteados.length === numeroMaximo){
        asignarTextoElemento('p','Has agotado todos los números posibles. Reinicia el juego.');
    }else{
        //Si el número ya fue generado, generar otro número
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

condicionesIniciales()