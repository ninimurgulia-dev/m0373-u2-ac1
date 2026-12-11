// window.alert("Hola mundo")
// =========================================================================
// BLOC 1: PRIMERS CONTACTES (SENSE VARIABLES)
// =========================================================================

// TASCA 1: Finestra emergent (alert)
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
     window.alert("HOLA MUNDO");

}

// TASCA 2: Escriure un missatge fix a la consola
btnT2.addEventListener('click', executarTasca2);

function executarTasca2() {
    console.log("HOLA MUNDO");
   
}

// TASCA 3: Modificar text del DOM directament
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    outT3.textContent="texto modificado desde JS";
   // outT3.innerHTML="tetxto modificado desde JS" (TAMBIEN VALE LO MKISMO QUE TEXTCONTENT)

}

// TASCA 4: Operació matemàtica directa al DOM
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
    outT4.textContent= 15 + 27;
    //js es un lenguaje no tipado, el tipo se deduce.  Pregunta examen. 
}

// TASCA 5: Buidar un element del DOM
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
    outT5.textContent="";
}

// TASCA 6: Canviar propietat CSS directa (.style)
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
    outT6.style.backgroundColor="yellow";
    outT6.style.border="3px solid purple";
    outT6.style.color="red";
}


// =========================================================================
// BLOC 2: VARIABLES, TIPUS I LECTURA D'INPUTS
// =========================================================================

// TASCA 7: Crear una variable (const) i mostrar-la al DOM
btnT7.addEventListener('click', executarTasca7);

function executarTasca7() {
    let variable1="nuevo contenido";
    outT7.textContent="mi numero favorito es el 4"+ " porque es el dia de mi cumple"
}

// TASCA 8: Variable que canvia (let) - Comptador de clics
btnT8.addEventListener('click', executarTasca8);
    let contador = 0;
function executarTasca8() {
    contador = contador + 1;
   // if(contador < 20)

     //contador pasa a ser una VARIABLE
    contador= contador +1;
    //contador++;
    outT8.textContent=contador;

}
 

// TASCA 9: Llegir una variable del DOM i mostrar-la al DOM
btnT9.addEventListener('click', executarTasca9);

function executarTasca9() {
    //leer el valor del imput inT9
    let variable=inT9.value;
    //meter valor input en outT9
    outT9.textContent=inT9.value;

}

// TASCA 10: Llegir una variable i treure-la per consola
btnT10.addEventListener('click', executarTasca10);

function executarTasca10() {
    let variable=inT10.value;
   console.log(variable);
   //console.log(inT10.value);


}

// TASCA 11: Llegir una variable del DOM i mostrar el seu tipus
btnT11.addEventListener('click', executarTasca11);

function executarTasca11() {
    let dato = inT11.value;
    let tipoDato = typeof dato;
    outT11.textContent = tipoDato;

    

}

// TASCA 12: Llegir del DOM, convertir a número i mostrar nou tipus
btnT12.addEventListener('click', executarTasca12);

function executarTasca12() {
    let dato = inT12.value;
    let datoConvertido = Number (dato)
    let tipoDato= typeof datoConvertido;
    outT12.textContent = tipoDato;

}

// TASCA 13: Llegir dues variables del DOM, sumar-les i mostrar resultat
btnT13.addEventListener('click', executarTasca13);

function executarTasca13() {
    let num1 = Number (inT13A.value);
    let num2 = Number (inT13B.value);
    let suma = num1 + num2;
    outT13.textContent = suma;

}


// =========================================================================
// BLOC 3: CONDICIONALS (PRESA DE DECISIONS)
// =========================================================================


// TASCA 14: Llegir edat i dir si és major o menor d'edat
btnT14.addEventListener('click', executarTasca14);

function executarTasca14() {
    let edad = Number(inT14.value);
    let mensaje;

    if (edad >= 18) {
        mensaje = "Ets major d'edat";
    } else {
        mensaje = "Ets menor d'edat";
    }

    outT14.textContent = mensaje;
}


// TASCA 15: Endevina el número secret
btnT15.addEventListener('click', executarTasca15);

function executarTasca15() {
    let numeroSecreto = 4;
    let numeroUsuario = Number(inT15.value);
    let mensaje;

    if (numeroSecreto === numeroUsuario) {
        mensaje = "Has acertado";
    } else {
        mensaje = "Has fallado";
    }

    outT15.textContent = mensaje;
}


// TASCA 16: Llegir any de naixement i indicar generació
btnT16.addEventListener('click', executarTasca16);

function executarTasca16() {
    let ano = Number(inT16.value);
    let mensaje;

    if (ano >= 2013) {
        mensaje = "Eres de Generación Beta";
    } else if (ano >= 1997) {
        mensaje = "Eres de Generación Z";
    } else if (ano >= 1981) {
        mensaje = "Eres de Generación Milenial";
    } else {
        mensaje = "Generación anterior a la Milenial";
    }

    outT16.textContent = mensaje;
}



// =========================================================================
// BLOC 4: BUCLES I ITERACIONS
// =========================================================================

// TASCA 17: Compte enrere per consola amb bucle for clàssic
btnT17.addEventListener('click', executarTasca17);

function executarTasca17() {
    let numero = inT17.value;
    for( let i=0; i<=numero ; i++){
        console.log(i);
}


}

// TASCA 18: Compte enrere per consola amb for...in i rang creat
btnT18.addEventListener('click', executarTasca18);

function executarTasca18() {
     let numero = inT18.value;
    for( let i = numero ; i>=0 ; i--){
        console.log(i);
}

}

// TASCA 19: Compte enrere al DOM sense setInterval
btnT19.addEventListener('click', executarTasca19);

function executarTasca19() {
     let numero = inT19.value;
    for( let i = numero ; i>=0 ; i--){
        mensaje = $
    }
     outT19.textContent = i;
v