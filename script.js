// Ejercicio 1 - Saludo personalizado
// Crea una función llamada saludar que acepte un nombre como argumento y devuelva un mensaje de saludo como "¡Hola, [nombre]!"

function saludar(name) {
    return "¡Hola, " + name + "!";
};
console.log(saludar("Maialen"));

// Ejercicio 2 - Suma de dos números
// Crea una función llamada suma que acepte dos números y devuelva la suma de estos.

function suma(a, b) {
    return a + b;
};
console.log(suma(5, 8));

// Ejercicio 3 - Números pares
// Escribe una función llamada esPar que reciba un número y devuelva true si es par o false si es impar
function esPar(number) {
    if (typeof number === "number" && !isNaN(number)) {
        if (number % 2 === 0) {
            return true;
        } else if (number % 2 !== 0) {
            return false;
        }
    } else {
        return "Valor no aceptado";
}
}; 
console.log(esPar(25));
console.log(esPar(2));
console.log(esPar("5"));

// Ejercicio 4 - Mayor de tres números
//Escribe una función llamada mayorDeTres que reciba tres números como argumentos y devuelva el número mayor
// Preguntar, en el segundo console.log aparece undefined
function mayorDeTres(a, b, c) {
    if (typeof a === "number" && !isNaN(a) && 
        typeof b === "number" && !isNaN(b) && 
        typeof c === "number" && !isNaN(c)) {
        if (a > b && a > c) {
            return "El número " + a + " es el mayor";
        } else if (b > a && b > c) {
            return "El número " + b + " es el mayor";
        } else if (c > a && c > b) {
            return "El número " + c + " es el mayor";
    } else {
        return "Valor no aceptado";
    }
}
};

console.log(mayorDeTres(5, 8, 9));
console.log(mayorDeTres("5", "8", "2"));

// Ejercicio 5 - Conversión de grados Celsius a Fahrenheit
// Crea una función llamada celsiusAFahrenheit que convierta una temperatura de grados Celsius a Farenheit usando la fórmula F = (C* 9/5) + 32

function celsiusAFarenheit (celsius) {
    if (typeof celsius === "number" && !isNaN(celsius)) {
        return (celsius * 9 / 5) + 32
    } else {
        return "Valor no aceptado";
    }
};

console.log(celsiusAFarenheit(89));
console.log(celsiusAFarenheit("89"));

// Para validar los datos se separarían las funciones.