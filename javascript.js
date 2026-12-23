// ======================================
// REGISTRO DEL ESTUDIANTE
// ======================================

// Mostrar el formulario de registro
function mostrarRegistro() {

    let registro = document.getElementById("registro");
    let boton = document.getElementById("botonComenzar");

    registro.style.display = "block";
    boton.style.display = "none";
}


// Registrar el nombre del estudiante
let formulario = document.querySelector("#registro form");

if (formulario) {

    formulario.addEventListener("submit", function(evento) {

        let nombre = document.getElementById("nombre").value.trim();

        if (nombre === "") {

            evento.preventDefault();
            alert("Por favor, escribe tu nombre.");

        } else {

            sessionStorage.clear();
            sessionStorage.setItem("nombreJugador", nombre);
        }
    });
}


// ======================================
// SELECCIÓN DEL NIVEL
// ======================================

let selectorNivel = document.getElementById("dificultad");

if (selectorNivel) {

    let nivelGuardado = sessionStorage.getItem("nivelSeleccionado");

    if (nivelGuardado !== null) {
        selectorNivel.value = nivelGuardado;
    } else {
        sessionStorage.setItem("nivelSeleccionado", selectorNivel.value);
    }

    selectorNivel.addEventListener("change", function() {

        let nivel = selectorNivel.value;
        sessionStorage.setItem("nivelSeleccionado", nivel);
    });
}


// ======================================
// VARIABLES GENERALES DEL JUEGO
// ======================================

let preguntas = [];
let preguntaActual = 0;
let puntos = 0;
let primerIntento = true;
let operacionActual = "";
let nivelActual = "";
let esperandoSiguiente = false;
let temporizador = null;


// ======================================
// SISTEMA DE AUDIO DEL MUNDO ESPACIAL
// Se activa únicamente en la página de juegos.
// No interviene en cálculos, preguntas ni puntajes.
// ======================================

const audioDelJuego = document.getElementById("zonaPregunta") ? {
    // Reemplaza este archivo por la música que quieras usar durante la partida.
    musica: new Audio("sonido/musica_fondo_juego.mp3"),
    error: new Audio("sonido/error.wav"),
    teclado: "sonido/paralosbotonesdeteclado.wav",
    contexto: null,
    musicaIniciada: false
} : null;

if (audioDelJuego) {
    audioDelJuego.musica.loop = false;

    // Música ambiental muy suave
    audioDelJuego.musica.volume = 0.05;

    audioDelJuego.musica.preload = "auto";

    // Sonido de error moderado
    audioDelJuego.error.volume = 0.18;
    audioDelJuego.error.playbackRate = 1.10;

    let temporizadorMusica = null;

function iniciarMusicaEspacial() {
    if (!audioDelJuego) return;

    clearTimeout(temporizadorMusica);

    if (!audioDelJuego.musica.paused) return;

    audioDelJuego.musica.currentTime = 0;

    audioDelJuego.musica.play().then(function() {
        audioDelJuego.musicaIniciada = true;

        // Reproducir durante 40 segundos
        temporizadorMusica = setTimeout(function() {
            audioDelJuego.musica.pause();
            audioDelJuego.musica.currentTime = 0;

            // Esperar 8 segundos y volver a reproducir
            temporizadorMusica = setTimeout(function() {
                audioDelJuego.musicaIniciada = false;
                iniciarMusicaEspacial();
            }, 8000);

        }, 40000);

    }).catch(function() {});
}


    // Los navegadores pueden bloquear la reproducción automática.
    // El primer toque/clic del jugador (incluido el planeta) habilita la música.
    window.addEventListener("load", iniciarMusicaEspacial, { once: true });
    document.addEventListener("pointerdown", iniciarMusicaEspacial);
    document.addEventListener("keydown", iniciarMusicaEspacial);

    window.addEventListener("pagehide", detenerMusicaEspacial);

    const campoAudioRespuesta = document.getElementById("respuesta_usuario");
    if (campoAudioRespuesta) {
        campoAudioRespuesta.addEventListener("keydown", function(evento) {
            if (evento.repeat) return;
            if (/^[0-9,.-]$/.test(evento.key)) {
                reproducirSonidoTeclado();
            } else if (evento.key === "Backspace" || evento.key === "Delete") {
                reproducirBorrado();
            }
        });
    }
}

function iniciarMusicaEspacial() {
    if (!audioDelJuego || !audioDelJuego.musica.paused) return;
    audioDelJuego.musica.play().then(function() {
        audioDelJuego.musicaIniciada = true;
    }).catch(function() {
        // Se reintentará en la siguiente interacción del jugador.
    });
}

function detenerMusicaEspacial() {
    if (!audioDelJuego) return;

    clearTimeout(temporizadorMusica);

    audioDelJuego.musica.pause();
    audioDelJuego.musica.currentTime = 0;
    audioDelJuego.musicaIniciada = false;
}


function obtenerContextoAudio() {
    if (!audioDelJuego) return null;
    const ConstructorAudio = window.AudioContext || window.webkitAudioContext;
    if (!ConstructorAudio) return null;
    if (!audioDelJuego.contexto) {
        audioDelJuego.contexto = new ConstructorAudio();
    }
    if (audioDelJuego.contexto.state === "suspended") {
        audioDelJuego.contexto.resume();
    }
    return audioDelJuego.contexto;
}

function reproducirTonos(secuencia, forma = "sine", volumen = 0.12) {
    const contexto = obtenerContextoAudio();
    if (!contexto) return;
    let inicio = contexto.currentTime;
    secuencia.forEach(function(nota) {
        const oscilador = contexto.createOscillator();
        const ganancia = contexto.createGain();
        oscilador.type = forma;
        oscilador.frequency.setValueAtTime(nota[0], inicio + nota[1]);
        ganancia.gain.setValueAtTime(0.0001, inicio + nota[1]);
        ganancia.gain.exponentialRampToValueAtTime(volumen, inicio + nota[1] + 0.015);
        ganancia.gain.exponentialRampToValueAtTime(0.0001, inicio + nota[1] + nota[2]);
        oscilador.connect(ganancia);
        ganancia.connect(contexto.destination);
        oscilador.start(inicio + nota[1]);
        oscilador.stop(inicio + nota[1] + nota[2] + 0.02);
    });
}

function reproducirSonidoTeclado() {
    if (!audioDelJuego) return;
    const sonido = new Audio(audioDelJuego.teclado);
    sonido.volume = 0.40;
    sonido.play().catch(function() {});
}

function reproducirBorrado() {
    reproducirTonos([[520, 0, 0.055], [390, 0.045, 0.06]], "triangle", 0.055);
}

function reproducirConfirmacion() {
    reproducirTonos([[660, 0, 0.065]], "square", 0.045);
}

function reproducirSeleccion() {
    reproducirTonos([[520, 0, 0.07], [760, 0.045, 0.07]], "sine", 0.07);
}

function reproducirCorrecto() {
    reproducirTonos([[523.25, 0, 0.13], [659.25, 0.11, 0.13], [783.99, 0.22, 0.2]], "sine", 0.13);
}

function reproducirTransicion() {
    reproducirTonos([[440, 0, 0.07], [587.33, 0.065, 0.09]], "triangle", 0.07);
}

function reproducirCelebracion() {
    reproducirTonos([[523.25, 0, 0.16], [659.25, 0.14, 0.16], [783.99, 0.28, 0.16], [1046.5, 0.42, 0.34]], "sine", 0.14);
}

// ======================================
// AYUDAS PARA EL NIVEL DIFÍCIL
// ======================================

function azar(minimo, maximo) {

    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}


// Convierte décimas en texto con coma
function textoDecimal(decimas) {

    return (decimas / 10).toFixed(1).replace(".", ",");
}


// Los números negativos se muestran entre paréntesis
function conParentesis(texto) {

    if (texto.charAt(0) === "-") {
        return "(" + texto + ")";
    }

    return texto;
}


// Calcula suma, resta o multiplicación
function calcular(operacion, a, b) {

    if (operacion === "suma") return a + b;
    if (operacion === "resta") return a - b;

    return a * b;
}


// ======================================
// TABLAS DE FRACCIONES Y SÍMBOLOS
// ======================================

const FRACCIONES = {

    suma: [
        ["1/2", "1/4", "3/4", "2/4", "1/4", "4/4"],
        ["1/3", "1/3", "2/3", "1/3", "3/3", "1/6"]
    ],

    resta: [
        ["3/4", "1/4", "1/2", "3/4", "1/4", "4/4"],
        ["2/3", "1/3", "1/3", "2/3", "3/3", "1/6"]
    ],

    multiplicacion: [
        ["1/2", "1/3", "1/6", "2/5", "1/5", "2/6"],
        ["2/3", "1/5", "2/15", "3/8", "2/8", "3/15"]
    ],

    division: [
        ["1/2", "1/4", "2", "1/8", "1/2", "4"],
        ["3/4", "1/4", "3", "3/16", "1/3", "4"]
    ]
};


const SIMBOLOS = {
    suma: "+",
    resta: "-",
    multiplicacion: "×",
    division: "÷"
};


// ======================================
// GENERAR UNA PREGUNTA DEL NIVEL DIFÍCIL
// ======================================

// Preguntas 1-2: un número negativo
// Preguntas 3-4: dos negativos
// Preguntas 5-6: decimales
// Preguntas 7-8: fracciones
// Preguntas 9-10: negativos y decimales

function generarPreguntaDificil(numeroPregunta) {

    let operacion = operacionActual;

    let porFactores = operacion === "multiplicacion" ||
                      operacion === "division";

    let numero1;
    let numero2;
    let opciones;

    if (numeroPregunta < 4) {

        let signo1;

        if (numeroPregunta < 2) {
            signo1 = 1;
        } else {
            signo1 = -1;
        }

        let a = signo1 * azar(porFactores ? 3 : 1, 9);
        let b = -azar(porFactores ? 2 : 1, 9);
        let r;

        if (operacion === "division") {

            r = (signo1 === 1 ? -1 : 1) * Math.abs(a);
            a = r * b;

        } else {

            r = calcular(operacion, a, b);
        }

        numero1 = String(a);
        numero2 = String(b);

        if (porFactores) {

            opciones = [r, -r, r + 2, -r - 2];

        } else {

            opciones = [r, r + 2, r - 2, r + 4];
        }

        for (let i = 0; i < opciones.length; i++) {
            opciones[i] = String(opciones[i]);
        }

    } else if (numeroPregunta === 6 || numeroPregunta === 7) {

        let fila = FRACCIONES[operacion][numeroPregunta - 6];

        numero1 = fila[0];
        numero2 = fila[1];
        opciones = [];

        for (let i = 2; i < fila.length; i++) {
            opciones.push(fila[i]);
        }

    } else {

        let conNegativo = numeroPregunta >= 8;
        let r;

        if (operacion === "multiplicacion") {

            let a = azar(11, 49);

            if (conNegativo) {
                a = -a;
            }

            let b = azar(2, 9);

            r = a * b;

            numero1 = textoDecimal(a);
            numero2 = String(b);

        } else if (operacion === "division") {

            let b = azar(2, 5);

            r = azar(11, 49);

            if (conNegativo) {
                r = -r;
            }

            numero1 = textoDecimal(r * b);
            numero2 = String(b);

        } else {

            let a = azar(10, 109);
            let b = azar(10, 59);

            if (operacion === "resta" && !conNegativo && b > a) {

                let temporal = a;
                a = b;
                b = temporal;
            }

            if (conNegativo) {
                a = -a;
            }

            r = calcular(operacion, a, b);

            numero1 = textoDecimal(a);
            numero2 = textoDecimal(b);
        }

        opciones = [r, r + 10, r - 10, r + 20];

        for (let i = 0; i < opciones.length; i++) {
            opciones[i] = textoDecimal(opciones[i]);
        }
    }

    let respuesta = opciones[0];

    // Mezclar las cuatro opciones
    for (let i = opciones.length - 1; i > 0; i--) {

        let posicionAleatoria = azar(0, i);

        let temporal = opciones[i];
        opciones[i] = opciones[posicionAleatoria];
        opciones[posicionAleatoria] = temporal;
    }

    return {
        num1: conParentesis(numero1),
        num2: conParentesis(numero2),
        num3: 0,
        simbolo: SIMBOLOS[operacion],
        respuesta: respuesta,
        opciones: opciones,
        primerIntentoCorrecto: true
    };
}

// ======================================
// GENERAR UNA PREGUNTA
// ======================================

function generarPregunta(numeroPregunta) {

    let numero1;
    let numero2;
    let numero3 = 0;
    let respuesta;
    let simbolo;
    let opciones = [];

    let nivel = nivelActual;

    if (nivel === "dificil") {
        return generarPreguntaDificil(numeroPregunta);
    }


    // ======================================
    // NIVEL FÁCIL
    // ======================================

    if (nivel === "facil") {

        if (operacionActual === "suma") {

            numero1 = Math.floor(Math.random() * 9) + 1;
            numero2 = Math.floor(Math.random() * 9) + 1;

            respuesta = numero1 + numero2;
            simbolo = "+";

        } else if (operacionActual === "resta") {

            numero1 = Math.floor(Math.random() * 9) + 1;
            numero2 = Math.floor(Math.random() * numero1) + 1;

            respuesta = numero1 - numero2;
            simbolo = "-";

        } else if (operacionActual === "multiplicacion") {

            numero1 = Math.floor(Math.random() * 10) + 1;
            numero2 = Math.floor(Math.random() * 10) + 1;

            respuesta = numero1 * numero2;
            simbolo = "×";

        } else if (operacionActual === "division") {

            numero2 = Math.floor(Math.random() * 10) + 1;

            let resultado = Math.floor(Math.random() * 10) + 1;

            numero1 = numero2 * resultado;

            respuesta = resultado;
            simbolo = "÷";
        }
    }


    // ======================================
    // NIVEL MEDIO
    // ======================================

    else if (nivel === "medio") {

        if (operacionActual === "suma") {

            // Generar el primer término
            if (Math.random() < 0.5) {
                numero1 = Math.floor(Math.random() * 90) + 10;
            } else {
                numero1 = Math.floor(Math.random() * 900) + 100;
            }

            // Generar el segundo término
            if (Math.random() < 0.5) {
                numero2 = Math.floor(Math.random() * 90) + 10;
            } else {
                numero2 = Math.floor(Math.random() * 900) + 100;
            }

            // Generar el tercer término
            if (Math.random() < 0.5) {
                numero3 = Math.floor(Math.random() * 90) + 10;
            } else {
                numero3 = Math.floor(Math.random() * 900) + 100;
            }

            respuesta = numero1 + numero2 + numero3;
            simbolo = "+";


        } else if (operacionActual === "resta") {

            numero1 = Math.floor(Math.random() * 900) + 100;

            numero2 = Math.floor(Math.random() * (numero1 - 9)) + 10;

            respuesta = numero1 - numero2;
            simbolo = "-";


        } else if (operacionActual === "multiplicacion") {

            numero1 = Math.floor(Math.random() * 90) + 10;
            numero2 = Math.floor(Math.random() * 9) + 1;

            respuesta = numero1 * numero2;
            simbolo = "×";


        } else if (operacionActual === "division") {

            numero2 = Math.floor(Math.random() * 8) + 2;

            let resultado = Math.floor(Math.random() * 90) + 10;

            numero1 = numero2 * resultado;

            respuesta = resultado;
            simbolo = "÷";
        }
    }


    // ======================================
    // CREAR EL OBJETO DE LA PREGUNTA
    // ======================================

    let pregunta = {

        num1: numero1,
        num2: numero2,
        num3: numero3,
        simbolo: simbolo,
        respuesta: respuesta,
        opciones: opciones,
        primerIntentoCorrecto: true
    };

    return pregunta;
}


// ======================================
// GENERAR LAS 10 PREGUNTAS
// ======================================

function generarPreguntas() {

    preguntas = [];

    for (let i = 0; i < 10; i++) {

        let pregunta = generarPregunta(i);

        preguntas.push(pregunta);
    }
}


// ======================================
// INICIAR CUALQUIERA DE LAS OPERACIONES
// ======================================

function iniciarJuego(operacion) {

    // La música ambiental continúa durante toda la partida.
    iniciarMusicaEspacial();

    // Cancelar cualquier avance pendiente de una partida anterior.
    if (temporizador !== null) {
        clearTimeout(temporizador);
        temporizador = null;
    }

    // Recuperar el nivel seleccionado.
    nivelActual = sessionStorage.getItem("nivelSeleccionado");

    if (nivelActual === null) {
        nivelActual = "facil";
        sessionStorage.setItem("nivelSeleccionado", nivelActual);
    }

    operacionActual = operacion;
    preguntaActual = 0;
    puntos = 0;
    primerIntento = true;
    esperandoSiguiente = false;

    // Crear las diez preguntas de la operación seleccionada.
    generarPreguntas();

    // Mantener visibles el selector y los cuatro planetas.
    // Solo se muestra la zona de preguntas debajo de ellos.
    document.getElementById("zonaPregunta").style.display = "block";
    document.getElementById("zonaOperacion").style.display = "flex";
    document.getElementById("consultaResultado").style.display = "none";

    mostrarPregunta();

    // En celulares, bajar hasta las preguntas que están después
    // de las cuatro tarjetas de los planetas.
    if (window.innerWidth <= 700) {
        setTimeout(function() {
            document.getElementById("zonaPregunta").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 150);
    }
}


// ======================================
// FUNCIONES PARA INICIAR CADA PLANETA
// ======================================

function btnSumar() {
    iniciarJuego("suma");
}

function btnResta() {
    iniciarJuego("resta");
}

function btnProducto() {
    iniciarJuego("multiplicacion");
}

function btnDivision() {
    iniciarJuego("division");
}

// ======================================
// MOSTRAR LA PREGUNTA ACTUAL
// ======================================

function mostrarPregunta() {

    let pregunta = preguntas[preguntaActual];
    let nivel = nivelActual;

    esperandoSiguiente = false;

    document.getElementById("botonComprobar").disabled = false;

    document.getElementById("num1").textContent = pregunta.num1;
    document.getElementById("operacion").textContent = pregunta.simbolo;
    document.getElementById("num2").textContent = pregunta.num2;


    // Mostrar el tercer número cuando exista
    if (pregunta.num3 > 0) {

        document.getElementById("operacion2").textContent = pregunta.simbolo;
        document.getElementById("operacion2").style.display = "inline";

        document.getElementById("num3").textContent = pregunta.num3;
        document.getElementById("num3").style.display = "inline";

    } else {

        document.getElementById("operacion2").style.display = "none";
        document.getElementById("num3").style.display = "none";
    }


    // ======================================
    // MOSTRAR EL TIPO DE RESPUESTA SEGÚN EL NIVEL
    // ======================================

    if (nivel === "dificil") {

        document.getElementById("respuesta_usuario").style.display = "none";
        document.getElementById("botonComprobar").style.display = "none";

        document.getElementById("opcionesRespuesta").style.display = "flex";

        for (let i = 0; i < 4; i++) {

            document.getElementById("opcion" + i).textContent =
                pregunta.opciones[i];
        }

    } else {

        document.getElementById("respuesta_usuario").style.display = "inline-block";
        document.getElementById("botonComprobar").style.display = "inline-block";

        document.getElementById("opcionesRespuesta").style.display = "none";

        document.getElementById("respuesta_usuario").value = "";
    }


    document.getElementById("msj_correccion").textContent = "";

    document.getElementById("tituloPregunta").textContent =
        "Pregunta " + (preguntaActual + 1) + " de 10";

    primerIntento = true;
}


// ======================================
// COMPROBAR LA RESPUESTA
// ======================================

function corregir() {

    if (esperandoSiguiente) return;

    let campoRespuesta = document.getElementById("respuesta_usuario");

    let respuestaUsuario = campoRespuesta.value;

    if (respuestaUsuario === "") {

        alert("Escribe tu respuesta.");
        return;
    }

    let pregunta = preguntas[preguntaActual];

    if (Number(respuestaUsuario) === pregunta.respuesta) {

        procesarRespuesta(true);

    } else {

        procesarRespuesta(false);
    }
}


// ======================================
// SELECCIONAR UNA RESPUESTA DEL NIVEL DIFÍCIL
// ======================================

function seleccionarRespuesta(posicion) {

    if (esperandoSiguiente) return;

    reproducirSeleccion();

    let pregunta = preguntas[preguntaActual];

    let respuestaUsuario = pregunta.opciones[posicion];

    if (respuestaUsuario === undefined) {
        return;
    }

    if (respuestaUsuario === pregunta.respuesta) {

        procesarRespuesta(true);

    } else {

        procesarRespuesta(false);
    }
}


// ======================================
// PROCESAR SI LA RESPUESTA ES CORRECTA O INCORRECTA
// ======================================

function procesarRespuesta(esCorrecta) {

    let pregunta = preguntas[preguntaActual];

    if (esCorrecta === true) {

        reproducirCorrecto();

        // Sumar un punto únicamente si acierta en el primer intento.
        if (primerIntento === true) {
            puntos++;
        }

        document.getElementById("msj_correccion").textContent =
            "¡Muy bien! Respuesta correcta.";

        preguntaActual++;

        esperandoSiguiente = true;

        document.getElementById("botonComprobar").disabled = true;

        if (preguntaActual < 10) {

            temporizador = setTimeout(function() {

                reproducirTransicion();
                mostrarPregunta();

            }, 1000);

        } else {

            finalizarJuego();
        }

    } else {

        if (audioDelJuego) {
            const sonidoError = audioDelJuego.error.cloneNode();
            sonidoError.volume = 0.40;
            sonidoError.playbackRate = 1.25;
            sonidoError.play().then(function() {
                setTimeout(function() {
                    sonidoError.pause();
                    sonidoError.currentTime = 0;
                }, 900);
            }).catch(function() {});
        }

        // Registrar que el primer intento fue incorrecto.
        primerIntento = false;

        pregunta.primerIntentoCorrecto = false;

        document.getElementById("msj_correccion").textContent =
            "Inténtalo nuevamente. ¡Tú puedes!";
    }
}

// ======================================
// FINALIZAR EL JUEGO
// ======================================

function finalizarJuego() {

    reproducirCelebracion();

    document.getElementById("tituloPregunta").textContent =
        "¡Terminaste las 10 preguntas!";

    document.getElementById("zonaOperacion").style.display = "none";

    document.getElementById("msj_correccion").textContent =
        "Tu puntuación es: " + puntos + " de 10.";

    document.getElementById("consultaResultado").style.display = "block";

    // Guardar el puntaje de este planeta.
    sessionStorage.setItem("puntos_" + operacionActual, puntos);
}


// ======================================
// RESULTADOS DE LA PARTIDA
// ======================================

function verResultados() {

    window.location.href = "resultados.html";
}


// Mostrar los resultados de las cuatro operaciones
function mostrarResultados() {

    let planetas = [
        ["suma", "resultadoSumas", "Sumas"],
        ["resta", "resultadoRestas", "Restas"],
        ["multiplicacion", "resultadoMultiplicaciones", "Multiplicaciones"],
        ["division", "resultadoDivisiones", "Divisiones"]
    ];

    let total = 0;

    for (let i = 0; i < planetas.length; i++) {

        let operacion = planetas[i][0];
        let id = planetas[i][1];
        let titulo = planetas[i][2];

        let guardado = sessionStorage.getItem("puntos_" + operacion);

        if (guardado === null) {

            document.getElementById(id).textContent =
                titulo + ": sin jugar";

        } else {

            total += Number(guardado);

            document.getElementById(id).textContent =
                titulo + ": " + guardado + " de 10 puntos";
        }
    }

    let nombre = sessionStorage.getItem("nombreJugador");

    if (nombre !== null) {

        document.getElementById("nombreJugador").textContent =
            "Explorador: " + nombre;
    }

    document.getElementById("puntajeTotal").textContent =
        "Puntaje total: " + total + " puntos";
}


// Ejecutar los resultados cuando se abre esa página
if (document.getElementById("puntajeTotal")) {

    mostrarResultados();
}


// ======================================
// PERMITIR COMPROBAR CON LA TECLA ENTER
// ======================================

let campoEscritura = document.getElementById("respuesta_usuario");

if (campoEscritura) {

    campoEscritura.addEventListener("keydown", function(evento) {

        if (evento.key === "Enter") {
            reproducirConfirmacion();
            corregir();
        }
    });
}


// ======================================
// VOLVER A MOSTRAR LOS PLANETAS
// ======================================

function volverAJuegos() {

    clearTimeout(temporizador);

    // Se deja el diseño que define el CSS.
    document.querySelector(".contenedor-juegos").style.display = "";

    document.getElementById("zonaPregunta").style.display = "none";

    document.getElementById("zonaOperacion").style.display = "block";

    document.getElementById("opcionesRespuesta").style.display = "none";

    document.getElementById("respuesta_usuario").style.display = "inline-block";

    document.getElementById("botonComprobar").style.display = "inline-block";

    document.getElementById("consultaResultado").style.display = "none";

    document.getElementById("msj_correccion").textContent = "";
}

// ======================================
// FORMULARIO VISUAL DE CONTACTO
// ======================================

// Valida los campos y muestra una confirmación en pantalla.
// No envía información a servidores ni guarda datos.
let formularioContacto = document.getElementById("formularioContacto");

if (formularioContacto) {

    formularioContacto.addEventListener("submit", function(evento) {

        // Evita que el navegador envíe o recargue el formulario.
        evento.preventDefault();

        let nombreContacto = document.getElementById("contacto-nombre").value.trim();
        let correoContacto = document.getElementById("contacto-correo").value.trim();
        let mensajeContacto = document.getElementById("contacto-mensaje").value.trim();
        let estadoContacto = document.getElementById("estadoContacto");

        if (nombreContacto === "" || correoContacto === "" || mensajeContacto === "") {
            estadoContacto.textContent = "Por favor, completa todos los campos.";
            estadoContacto.className = "estado-contacto estado-contacto-error";
            return;
        }

        // Comprobar el formato básico del correo electrónico.
        let formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoCorreo.test(correoContacto)) {
            estadoContacto.textContent = "Escribe un correo electrónico válido.";
            estadoContacto.className = "estado-contacto estado-contacto-error";
            return;
        }

        // Confirmación visual: el mensaje no se transmite ni se almacena.
        estadoContacto.textContent = "¡Gracias, " + nombreContacto + "! El formulario se completó correctamente. Esta demostración no envía tu mensaje.";
        estadoContacto.className = "estado-contacto estado-contacto-exito";

        // Limpiar los campos para no dejar datos personales visibles.
        formularioContacto.reset();
    });
}


// ======================================
// MUSICA DE FONDO DE LA PAGINA RESULTADOS
// Se reproduce únicamente mientras se visita resultados.html.
// No modifica los resultados ni la lógica del juego.
// ======================================

const audioDeResultados = document.querySelector(".pagina-resultados")
    ? new Audio("sonido/musica_fondo_juego.mp3")
    : null;

if (audioDeResultados) {
    audioDeResultados.loop = true;
    audioDeResultados.volume = 0.05;
    audioDeResultados.preload = "auto";

    function iniciarMusicaResultados() {
        if (!audioDeResultados || !audioDeResultados.paused) return;

        audioDeResultados.play().catch(function() {
            // El navegador puede exigir una interacción del usuario.
        });
    }

    // Intentar reproducir al cargar la página.
    window.addEventListener("load", iniciarMusicaResultados, { once: true });

    // Si el navegador bloquea la reproducción automática, iniciar
    // después del primer clic, toque o tecla del usuario.
    document.addEventListener("pointerdown", iniciarMusicaResultados, { once: true });
    document.addEventListener("keydown", iniciarMusicaResultados, { once: true });

    // Detener el audio al abandonar la página.
    window.addEventListener("pagehide", function() {
        audioDeResultados.pause();
        audioDeResultados.currentTime = 0;
    });
}
