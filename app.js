let numeroSecreto = 0;
let intentos = 0;
let numerosSorteados = [];  
let numeroMaximo = 10;

function asignarTextoElemento (elemento, texto){
   let elementoHTML = document.querySelector(elemento);
   elementoHTML.innerHTML= texto;
   return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroSecreto);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Asertaste el número en ${intentos} ${(intentos == 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
         //el usuario no acertó.
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El número es menor');
        } else {
            asignarTextoElemento('p', 'El número es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja () {
   //forma abreviada de realizar la funcion para vaciar la caja
    document.querySelector('#valorUsuario').value = '';
    /* 1 de las formas de limpiar la caja
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = '';*/
}

function generarNumeroSecreto() {
       let numeroGenedaro = Math.floor(Math.random()*numeroMaximo) + 1;
    //Si ya se sortearon todos los numeros
    if (numerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    }   else {
        //Si el numero es igual a un numero de la lista 
        if (numerosSorteados.includes(numeroGenedaro)) {
            return generarNumeroSecreto();
        } //Si el numero es diferente a un numero en la lista
            else {
            numerosSorteados.push(numeroGenedaro);  
            return numeroGenedaro;
        }
    }
}

function condicionesInicio () {
    asignarTextoElemento ('h1', 'Juego del número secreto!');
    asignarTextoElemento ('p', `Inserte un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    // limpiar caja
    limpiarCaja();
    // reiniciar mensaje de inicio
    // generar número aleatorio
    // reiniciar el número de intentos
    condicionesInicio();
    //deshabilidar el botón de nuevo juego
    document.getElementById('reiniciar') .setAttribute('disabled', 'true');
}

condicionesInicio();

