Calculadora Interactiva — Módulo 3 JavaScript

Proyecto de evaluación del Módulo 3 (Fundamentos de programación en JavaScript) — Talento Digital / Aalkemy.

Descripción

Aplicación de consola con menú interactivo que permite realizar operaciones matemáticas básicas (suma, resta, multiplicación y división), llevar un historial de operaciones, calcular estadísticas y filtrar resultados positivos.

Archivos del proyecto


index.html — página que carga y ejecuta la aplicación.
app.js — lógica completa del programa (funciones, condicionales, bucles, arreglos, objetos).
README.md — este documento.


Cómo ejecutar


Asegurarse de que index.html y app.js estén en la misma carpeta.
Abrir index.html con doble clic (o clic derecho → "Abrir con" → tu navegador).
La aplicación arranca automáticamente: van a aparecer ventanas de prompt() y alert() para navegar el menú.
Abrir la consola del navegador (F12 → pestaña "Console") para ver el detalle de cada operación, el historial y las estadísticas.



La aplicación usa prompt() y alert() (ventanas nativas del navegador), por lo que solo funciona abriendo index.html, no con Node.js.



Funcionalidades implementadas


Menú interactivo: bucle while + switch con 8 opciones (sumar, restar, multiplicar, dividir, ver historial, ver estadísticas, resultados positivos, salir).
Operaciones matemáticas: cada una en su propia función (sumar, restar, multiplicar, dividir).
Validaciones: pedirNumero() repite el prompt hasta recibir un número válido; dividir() controla la división por cero.
Arreglos y objetos: historial guarda cada operación como un objeto; estadisticas es un objeto con propiedades y métodos propios (calcularPromedio, obtenerResumen).
Bucles y arreglos de orden superior: forEach para recorrer el historial, y filter + map encadenados para obtener solo los resultados positivos.
Funciones: modularización completa, con funciones que llaman a otras funciones (registrarOperacion es invocada desde cada operación).


Estructura del código


Arreglo de historial y objeto de estadísticas.
Validación de datos (pedirNumero).
Registro de operaciones (registrarOperacion).
Funciones de cada operación matemática.
Funciones de visualización (historial, estadísticas, resultados positivos).
Menú principal (iniciarAplicacion).