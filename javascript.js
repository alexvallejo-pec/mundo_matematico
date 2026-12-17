/* MOSTRAR REGISTRO DEL JUGADOR */
// Esta función permite que el formulario de registro aparezca sin tener que cambiar de página y que el boton comenzar desapareca miestras se esta registrando el jugador.

function mostrarRegistro() {

    const registro = document.getElementById("registro"); // busca en el HTML el elemento que tiene el identificador registro y lo guarda en la constante registro.

    registro.style.display = "block";

    document.getElementById("botonComenzar").style.display = "none";

}

/* VARIABLES DEL JUEGO GLOBALES QUE VAN FUERA DE LA FUNCIONES. */

let respuestaCorrecta = 0; // Se declara la variable respuestacorrecta donde se almacenaran las respuestas correctas.
let preguntaActual = 0;  //la variable preguntaactual controla la posición o número de la pregunta que está resolviendo el jugador y se empieza por el 0,1,2,3,4,5,6,7,8,9 por el arregolo del array. 
let tipoOperacion = "suma"; // Esta variable identifica qué operación matemática está realizando el jugador.

/*ARREGLOS GLOBALES PARA CADA PREGUNTA*/
// Cada Arreglo almacena 10 objetos, Cada objeto representa una pregunta que contiene 4 propiedades numero1, operador, numero2 y respuesta correcta.

let preguntasSumas = []; 
let preguntasRestas = [];  
let preguntasMultiplicaciones = [];  
let preguntasDivisiones = [];  

function generarPreguntasSumas() { // Su objetivo es generar las preguntas de sumas que resolverá el jugador.

    preguntasSumas = [];

    for (let i = 0; i < 10; i++) { // Este ciclo repite las instruc 10 veces y aumenta una unidad en cada repetición

        let numero1 = Math.floor(Math.random() * 10) + 1;
        let numero2 = Math.floor(Math.random() * 10) + 1;

        let pregunta = {     // Se Crear el objeto por cada pregunta con 4 propiedades
            numero1: numero1,
            operador: "+",
            numero2: numero2,
            respuesta: numero1 + numero2
        };

        preguntasSumas.push(pregunta); // Aquí utilizas el método push() para agregar el objeto pregunta al final del arreglo
    }
}

/* VARIABLES PARA GUARDAR LOS PUNTOS */

let puntosSumas = 0;  // Puntos obtenidos en las sumas.
let puntosRestas = 0;  // Puntos obtenidos en las restas.
let puntosMultiplicaciones = 0;  // Puntos obtenidos en las multiplicaciones.
let puntosDivisiones = 0;  // Puntos obtenidos en las divisiones.
let respuestasCorrectas = 0;  // Cantidad de respuestas correctas.
let respuestasIncorrectas = 0; // Cantidad de respuestas incorrectas.


/* SELECCIONAR EL PLANETA DE SUMAS */

function btnSumar() {  // Se ejecuta cuando el jugador hace clic en el planeta de las sumas.

    tipoOperacion = "suma";

    preguntaActual = 0;
    respuestasCorrectas = 0;
    respuestasIncorrectas = 0;

    document.getElementById("msj_correccion").innerText = ""; // Aquí sí estás interactuando directamente con el HTML. Y innerText = "" limpia el texto que aparece dentro de ese elemento.

    generarPreguntasSumas(); // Crea las preguntas en el arreglo.
    mostrarPreguntaSuma(); // Envía los números y el operador a los elementos HTMLpara visualizarlos

}

/* MOSTRAR PREGUNTAS DE SUMAS */

function mostrarPreguntaSuma() {

    let pregunta = preguntasSumas[preguntaActual];

    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let operacion = document.getElementById("operacion");
    let zonaPregunta = document.getElementById("zonaPregunta");

    respuestaCorrecta = pregunta.respuesta;

    num1.innerText = pregunta.numero1;
    operacion.innerText = pregunta.operador;
    num2.innerText = pregunta.numero2;

    document.getElementById("respuesta_usuario").value = "";
    document.getElementById("respuesta_usuario").style.display = "inline-block";
    document.getElementById("botonComprobar").style.display = "inline-block";
    document.getElementById("zonaOperacion").style.display = "flex";
    document.getElementById("tituloPregunta").style.display = "block";

    zonaPregunta.style.display = "block";
    zonaPregunta.scrollIntoView();

    

}

/* GENERAR PREGUNTAS ALEATORIAS DE RESTAS */

function generarPreguntasRestas() {

    preguntasRestas = [];

    for (let i = 0; i < 10; i++) {

        let numero1 = Math.floor(Math.random() * 10) + 1;
        let numero2 = Math.floor(Math.random() * 10) + 1;

        if (numero1 < numero2) {

            let auxiliar = numero1;
            numero1 = numero2;
            numero2 = auxiliar;

        }

        let pregunta = {
            numero1: numero1,
            operador: "-",
            numero2: numero2,
            respuesta: numero1 - numero2
        };

        preguntasRestas.push(pregunta);
    }
}

/* SELECCIONAR EL PLANETA DE RESTAS */

function btnResta() {

    tipoOperacion = "resta";

    preguntaActual = 0;
    respuestasCorrectas = 0;
    respuestasIncorrectas = 0;

    document.getElementById("msj_correccion").innerText = "";

    generarPreguntasRestas();
    mostrarPreguntaResta();

}

/* MOSTRAR PREGUNTAS DE RESTAS */

function mostrarPreguntaResta() {

    let pregunta = preguntasRestas[preguntaActual];

    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let operacion = document.getElementById("operacion");
    let zonaPregunta = document.getElementById("zonaPregunta");

    respuestaCorrecta = pregunta.respuesta;

    num1.innerText = pregunta.numero1;
    operacion.innerText = pregunta.operador;
    num2.innerText = pregunta.numero2;

    document.getElementById("respuesta_usuario").value = "";
    document.getElementById("respuesta_usuario").style.display = "inline-block";
    document.getElementById("botonComprobar").style.display = "inline-block";
    document.getElementById("zonaOperacion").style.display = "flex";
    document.getElementById("tituloPregunta").style.display = "block";

    zonaPregunta.style.display = "block";
    zonaPregunta.scrollIntoView();

}

/* SELECCIONAR EL PLANETA DE MULTIPLICACIONES */

function btnProducto() {

    tipoOperacion = "multiplicacion";

    preguntaActual = 0;
    respuestasCorrectas = 0;
    respuestasIncorrectas = 0;

    document.getElementById("msj_correccion").innerText = "";

    generarPreguntasMultiplicaciones();
    mostrarPreguntaMultiplicacion();

}

/* GENERAR PREGUNTAS ALEATORIAS DE MULTIPLICACIONES */

function generarPreguntasMultiplicaciones() {

    preguntasMultiplicaciones = [];

    for (let i = 0; i < 10; i++) {

        let numero1 = Math.floor(Math.random() * 10) + 1;
        let numero2 = Math.floor(Math.random() * 10) + 1;

        let pregunta = {
            numero1: numero1,
            operador: "x",
            numero2: numero2,
            respuesta: numero1 * numero2
        };

        preguntasMultiplicaciones.push(pregunta);
    }
}

/* MOSTRAR PREGUNTAS DE MULTIPLICACIONES */

function mostrarPreguntaMultiplicacion() {

    let pregunta = preguntasMultiplicaciones[preguntaActual];

    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let operacion = document.getElementById("operacion");
    let zonaPregunta = document.getElementById("zonaPregunta");

    respuestaCorrecta = pregunta.respuesta;

    num1.innerText = pregunta.numero1;
    operacion.innerText = pregunta.operador;
    num2.innerText = pregunta.numero2;

    document.getElementById("respuesta_usuario").value = "";
    document.getElementById("respuesta_usuario").style.display = "inline-block";
    document.getElementById("botonComprobar").style.display = "inline-block";
    document.getElementById("zonaOperacion").style.display = "flex";
    document.getElementById("tituloPregunta").style.display = "block";

    zonaPregunta.style.display = "block";
    zonaPregunta.scrollIntoView();

}

/* SELECCIONAR EL PLANETA DE DIVISIONES */

function btnDivision() {

    tipoOperacion = "division";

    preguntaActual = 0;
    respuestasCorrectas = 0;
    respuestasIncorrectas = 0;

    document.getElementById("msj_correccion").innerText = "";

    generarPreguntasDivisiones();
    mostrarPreguntaDivision();

}

/* GENERAR PREGUNTAS ALEATORIAS DE DIVISIONES */

function generarPreguntasDivisiones() {

    preguntasDivisiones = [];

    for (let i = 0; i < 10; i++) {

        let numero2 = Math.floor(Math.random() * 10) + 1;
        let resultado = Math.floor(Math.random() * 10) + 1;

        let numero1 = numero2 * resultado;

        let pregunta = {
            numero1: numero1,
            operador: "÷",
            numero2: numero2,
            respuesta: resultado
        };

        preguntasDivisiones.push(pregunta);
    }
}

/* MOSTRAR PREGUNTAS DE DIVISIONES */

function mostrarPreguntaDivision() {

    let pregunta = preguntasDivisiones[preguntaActual];

    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let operacion = document.getElementById("operacion");
    let zonaPregunta = document.getElementById("zonaPregunta");

    respuestaCorrecta = pregunta.respuesta;

    num1.innerText = pregunta.numero1;
    operacion.innerText = pregunta.operador;
    num2.innerText = pregunta.numero2;

    document.getElementById("respuesta_usuario").value = "";
    document.getElementById("respuesta_usuario").style.display = "inline-block";
    document.getElementById("botonComprobar").style.display = "inline-block";
    document.getElementById("zonaOperacion").style.display = "flex";
    document.getElementById("tituloPregunta").style.display = "block";

    zonaPregunta.style.display = "block";
    zonaPregunta.scrollIntoView();

}

/* COMPROBAR LA RESPUESTA DEL JUGADOR */

function corregir() {

    let respuesta = Number(document.getElementById("respuesta_usuario").value);

    let mensaje = document.getElementById("msj_correccion");

    if (respuesta == respuestaCorrecta) {

        preguntaActual = preguntaActual + 1;

        respuestasCorrectas = respuestasCorrectas + 1;

        /* SUMAR UN PUNTO POR RESPUESTA CORRECTA */

        if (tipoOperacion == "suma") {

            puntosSumas = puntosSumas + 1;

        } else if (tipoOperacion == "resta") {

            puntosRestas = puntosRestas + 1;

        } else if (tipoOperacion == "multiplicacion") {

            puntosMultiplicaciones = puntosMultiplicaciones + 1;

        } else if (tipoOperacion == "division") {

            puntosDivisiones = puntosDivisiones + 1;

        }

        mensaje.innerText = "¡Excelente! Tu respuesta es correcta.";

    } else {

        preguntaActual = preguntaActual + 1;

        respuestasIncorrectas = respuestasIncorrectas + 1;

        mensaje.innerText = "¡Fallaste! Continua.";

    }

        /* MOSTRAR LA SIGUIENTE PREGUNTA */

    if (preguntaActual < 10) {

        if (tipoOperacion == "suma") {

            mostrarPreguntaSuma();

        } else if (tipoOperacion == "resta") {

            mostrarPreguntaResta();

        } else if (tipoOperacion == "multiplicacion") {

            mostrarPreguntaMultiplicacion();

        } else if (tipoOperacion == "division") {

            mostrarPreguntaDivision();

        }

    } else {

        /* MENSAJE AL TERMINAR LAS 10 PREGUNTAS */

        if (tipoOperacion == "suma") {

            mensaje.innerText = "¡Felicitaciones! Completaste las 10 preguntas de sumas. Ahora puedes continuar con el planeta de las Restas.";

        } else if (tipoOperacion == "resta") {

            mensaje.innerText = "¡Felicitaciones! Completaste las 10 preguntas de restas. Ahora puedes continuar con el planeta de las Multiplicaciones.";

        } else if (tipoOperacion == "multiplicacion") {

            mensaje.innerText = "¡Felicitaciones! Completaste las 10 preguntas de multiplicaciones. Ahora puedes continuar con el planeta de las Divisiones.";

        } else if (tipoOperacion == "division") {

            mensaje.innerText = "¡Felicitaciones! Completaste las 10 preguntas de divisiones. Puedes consultar tus resultados.";
            

        }

        /* OCULTAR EL CAMPO Y EL BOTÓN COMPRBAR AL FINALIZAR LAS 10 PREGUNTAS */

        document.getElementById("respuesta_usuario").style.display = "none";

        document.getElementById("botonComprobar").style.display = "none";

        document.getElementById("zonaOperacion").style.display = "none";

        document.getElementById("tituloPregunta").style.display = "none";


    }

}
/* ENVIAR LOS RESULTADOS A LA PAGINA DE RESULTADOS */

function verResultados() {

    let nombre = new URLSearchParams(window.location.search).get("nombre") || "Jugador";
    let totalPuntos = puntosSumas + puntosRestas + puntosMultiplicaciones + puntosDivisiones;

    window.location.href = "resultados.html?nombre=" + encodeURIComponent(nombre) +
    "&sumas=" + puntosSumas +  // envía los puntos de las sumas El símbolo & permite separar los diferentes parámetros de la dirección URL
    "&restas=" + puntosRestas +
    "&multiplicaciones=" + puntosMultiplicaciones +
    "&divisiones=" + puntosDivisiones +
    "&total=" + totalPuntos;

}

/* MOSTRAR LOS RESULTADOS DEL JUGADOR */

function mostrarResultados() {

    let parametros = new URLSearchParams(window.location.search); // Recuperar los parámetros de la dirección URL

    let nombre = parametros.get("nombre") || "Jugador"; // crea una variable llamada nombre busca y recupera el valor del parámetro llamado nombre ||: es el operador lógico OR (O) "Jugador": es el valor alternativo si el dato recuperado está vacío o no existe.
    let sumas = parametros.get("sumas") || 0; //recupera los puntos de las sumas || permite establecer cero como valor alternativo cuando el parámetro no está disponible o está vacío.
    let restas = parametros.get("restas") || 0;
    let multiplicaciones = parametros.get("multiplicaciones") || 0;
    let divisiones = parametros.get("divisiones") || 0;
    let total = parametros.get("total") || 0;

    document.getElementById("nombreJugador").innerText = "Jugador: " + nombre;

    document.getElementById("resultadoSumas").innerText = "Sumas: " + sumas + " puntos";

    document.getElementById("resultadoRestas").innerText = "Restas: " + restas + " puntos";

    document.getElementById("resultadoMultiplicaciones").innerText = "Multiplicaciones: " + multiplicaciones + " puntos";

    document.getElementById("resultadoDivisiones").innerText = "Divisiones: " + divisiones + " puntos";

    document.getElementById("puntajeTotal").innerText = "Puntaje total: " + total + " puntos";

}

/* RECUPERAR LOS PUNTOS DE LA PARTIDA */

if (window.location.search.includes("sumas=")) {

    let parametros = new URLSearchParams(window.location.search);

    puntosSumas = Number(parametros.get("sumas")) || 0;
    puntosRestas = Number(parametros.get("restas")) || 0;
    puntosMultiplicaciones = Number(parametros.get("multiplicaciones")) || 0;
    puntosDivisiones = Number(parametros.get("divisiones")) || 0;

}

/* EJECUTAR LA FUNCION EN LA PAGINA DE RESULTADOS */

if (document.getElementById("puntajeTotal")) {

    mostrarResultados();

}

/* FUNCION DEL BOTON VOLVER A LOS JUEGOS CONSERVANDO LOS RESULTADOS */

function volverAJuegos() {

    window.location.href = "juegos.html" + window.location.search;

}
