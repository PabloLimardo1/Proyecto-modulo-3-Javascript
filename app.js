// =====================================================
// PROYECTO MÓDULO 3
// Fundamentos de Programación en JavaScript
// Calculadora Interactiva
// Talento Digital / Aalkemy
// =====================================================
//
// Cómo ejecutar:
// 1. Abrir la consola de Chrome/Edge (F12 -> pestaña "Console").
// 2. Copiar y pegar todo este código y presionar Enter.
// 3. Usar el menú interactivo (prompt) para navegar la aplicación.
//
// Nota: usa prompt() y alert(), por lo que SOLO funciona en la
// consola del navegador (no en Node.js).
// =====================================================

console.log("======================================");
console.log(" Calculadora Interactiva");
console.log(" Proyecto Módulo 3");
console.log("======================================");

// -----------------------------------------------------
// ARREGLO DE OPERACIONES
// Guarda cada operación realizada como un objeto,
// para poder mostrar el historial y filtrarlo después.
// -----------------------------------------------------

const historial = [];

// -----------------------------------------------------
// OBJETO DE ESTADÍSTICAS
// Mayor y menor resultado inician en null porque todavía
// no existen datos con los cuales comparar; se actualizan
// apenas se registra la primera operación.
// -----------------------------------------------------

const estadisticas = {
    totalOperaciones: 0,
    sumaResultados: 0,
    mayorResultado: null,
    menorResultado: null,

    // Método propio del objeto: calcula y devuelve el promedio.
    calcularPromedio: function () {
        if (this.totalOperaciones === 0) return 0;
        return this.sumaResultados / this.totalOperaciones;
    },

    // Método propio del objeto: arma el mensaje de resumen.
    obtenerResumen: function () {
        return (
            "===== ESTADÍSTICAS =====\n\n" +
            "Operaciones: " + this.totalOperaciones + "\n" +
            "Mayor resultado: " + this.mayorResultado + "\n" +
            "Menor resultado: " + this.menorResultado + "\n" +
            "Promedio: " + this.calcularPromedio().toFixed(2)
        );
    }
};

// -----------------------------------------------------
// VALIDAR NÚMERO
// Repite el prompt hasta que el usuario ingrese un valor
// numérico válido, evitando que la app falle con NaN.
// -----------------------------------------------------

function pedirNumero(mensaje) {

    let numero;

    while (true) {

        numero = Number(prompt(mensaje));

        if (!isNaN(numero)) {
            return numero;
        }

        alert("Debe ingresar un número válido.");

    }

}

// -----------------------------------------------------
// REGISTRAR OPERACIÓN
// Guarda la operación en el historial y actualiza las
// estadísticas generales (total, suma, mayor, menor).
// -----------------------------------------------------

function registrarOperacion(tipo, numero1, numero2, resultado) {

    const operacion = {
        tipo: tipo,
        numero1: numero1,
        numero2: numero2,
        resultado: resultado
    };

    historial.push(operacion);

    estadisticas.totalOperaciones++;

    estadisticas.sumaResultados += resultado;

    if (
        estadisticas.mayorResultado === null ||
        resultado > estadisticas.mayorResultado
    ) {
        estadisticas.mayorResultado = resultado;
    }

    if (
        estadisticas.menorResultado === null ||
        resultado < estadisticas.menorResultado
    ) {
        estadisticas.menorResultado = resultado;
    }

}

// -----------------------------------------------------
// FUNCIÓN SUMAR
// -----------------------------------------------------

function sumar() {

    let numero1 = pedirNumero("Ingrese el primer número:");

    let numero2 = pedirNumero("Ingrese el segundo número:");

    let resultado = numero1 + numero2;

    registrarOperacion(
        "Suma",
        numero1,
        numero2,
        resultado
    );

    alert("Resultado: " + resultado);

    console.log(numero1 + " + " + numero2 + " = " + resultado);

}

// -----------------------------------------------------
// FUNCIÓN RESTAR
// -----------------------------------------------------

function restar() {

    let numero1 = pedirNumero("Ingrese el primer número:");

    let numero2 = pedirNumero("Ingrese el segundo número:");

    let resultado = numero1 - numero2;

    registrarOperacion(
        "Resta",
        numero1,
        numero2,
        resultado
    );

    alert("Resultado: " + resultado);

    console.log(numero1 + " - " + numero2 + " = " + resultado);

}

// -----------------------------------------------------
// FUNCIÓN MULTIPLICAR
// -----------------------------------------------------

function multiplicar() {

    let numero1 = pedirNumero("Ingrese el primer número:");

    let numero2 = pedirNumero("Ingrese el segundo número:");

    let resultado = numero1 * numero2;

    registrarOperacion(
        "Multiplicación",
        numero1,
        numero2,
        resultado
    );

    alert("Resultado: " + resultado);

    console.log(numero1 + " × " + numero2 + " = " + resultado);

}

// -----------------------------------------------------
// FUNCIÓN DIVIDIR
// Se valida que el divisor no sea cero antes de calcular,
// para evitar un resultado Infinity o NaN.
// -----------------------------------------------------

function dividir() {

    let numero1 = pedirNumero("Ingrese el primer número:");

    let numero2 = pedirNumero("Ingrese el segundo número:");

    if (numero2 === 0) {

        alert("No se puede dividir por cero.");

        return;

    }

    const resultado = numero1 / numero2;

    registrarOperacion(
        "División",
        numero1,
        numero2,
        resultado
    );

    alert("Resultado: " + resultado);

    console.log(numero1 + " / " + numero2 + " = " + resultado);

}
// -----------------------------------------------------
// MOSTRAR HISTORIAL
// Recorre el arreglo de objetos con forEach para imprimir
// cada operación registrada, sin borrar la consola.
// -----------------------------------------------------

function mostrarHistorial() {

    if (historial.length === 0) {

        alert("Todavía no hay operaciones realizadas.");
        return;

    }

    console.log("========== HISTORIAL ==========");

    historial.forEach(function (operacion, indice) {

        console.log(
            (indice + 1) + ". " +
            operacion.tipo +
            " | " +
            operacion.numero1 +
            " | " +
            operacion.numero2 +
            " | Resultado: " +
            operacion.resultado
        );

    });

    alert("El historial fue mostrado en la consola.");

}

// -----------------------------------------------------
// FILTRAR RESULTADOS POSITIVOS (map y filter)
// filter() se queda solo con las operaciones de resultado
// positivo, y map() extrae únicamente el valor numérico.
// -----------------------------------------------------

function mostrarResultadosPositivos() {

    let positivos = historial
        .filter(function (operacion) {
            return operacion.resultado > 0;
        })
        .map(function (operacion) {
            return operacion.resultado;
        });

    console.log("Resultados positivos:");
    console.log(positivos);

    alert("Resultados positivos mostrados en la consola.");

}

// -----------------------------------------------------
// MOSTRAR ESTADÍSTICAS
// Usa los métodos propios del objeto "estadisticas"
// (calcularPromedio y obtenerResumen).
// -----------------------------------------------------

function mostrarEstadisticas() {

    if (estadisticas.totalOperaciones === 0) {

        alert("No existen operaciones registradas.");
        return;

    }

    let mensaje = estadisticas.obtenerResumen();

    alert(mensaje);

    console.log(mensaje);

}

// -----------------------------------------------------
// MENÚ PRINCIPAL
// Bucle while que mantiene el programa activo hasta que
// el usuario elige la opción "8. Salir".
// -----------------------------------------------------

function iniciarAplicacion() {

    let opcion = "";

    while (opcion !== "8") {

        opcion = prompt(

`==============================

 SISTEMA MATEMÁTICO

==============================

1. Sumar
2. Restar
3. Multiplicar
4. Dividir
5. Ver historial
6. Ver estadísticas
7. Resultados positivos
8. Salir

Seleccione una opción:`

        );

        switch (opcion) {

            case "1":
                sumar();
                break;

            case "2":
                restar();
                break;

            case "3":
                multiplicar();
                break;

            case "4":
                dividir();
                break;

            case "5":
                mostrarHistorial();
                break;

            case "6":
                mostrarEstadisticas();
                break;

            case "7":
                mostrarResultadosPositivos();
                break;

            case "8":
                alert("Gracias por utilizar el sistema.");
                console.log("Programa finalizado.");
                break;

            default:
                alert("Opción no válida.");

        }

    }

}

// -----------------------------------------------------
// INICIAR PROGRAMA
// -----------------------------------------------------

iniciarAplicacion();
