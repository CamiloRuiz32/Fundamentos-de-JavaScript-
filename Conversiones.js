// =====================================================
// CONVERSIÓN IMPLÍCITA Y EXPLÍCITA EN JAVASCRIPT
// =====================================================


// -----------------------------------------------------
// EJERCICIO 1: CONCATENACIÓN AUTOMÁTICA
// -----------------------------------------------------
console.log("EJERCICIO 1: CONCATENACIÓN AUTOMÁTICA");

let a = "10" + 5;
console.log("Resultado de a:", a);          // "105"
console.log("Tipo de dato de a:", typeof a); // string
console.log("--------------------------------");


// -----------------------------------------------------
// EJERCICIO 2: OPERACIONES ARITMÉTICAS MIXTAS
// -----------------------------------------------------
console.log("EJERCICIO 2: OPERACIONES ARITMÉTICAS MIXTAS");

let b = "20" - 5;
let c = "10" * "2";
let d = "50" / "5";

console.log("Resultado de b:", b, "| Tipo:", typeof b); // 15, number
console.log("Resultado de c:", c, "| Tipo:", typeof c); // 20, number
console.log("Resultado de d:", d, "| Tipo:", typeof d); // 10, number
console.log("--------------------------------");


// -----------------------------------------------------
// EJERCICIO 3: COMPARACIONES
// -----------------------------------------------------
console.log("EJERCICIO 3: COMPARACIONES");

console.log(5 == "5");    // true -> compara solo valor
console.log(5 === "5");   // false -> compara valor y tipo
console.log(false == 0);  // true -> convierte false a 0
console.log(false === 0); // false -> tipos diferentes
console.log("--------------------------------");

// Explicación:
// ==  compara solo el valor (conversión implícita)
// === compara valor y tipo (sin conversión)
// Recomendado usar === porque es más seguro


// -----------------------------------------------------
// EJERCICIO 4: CONVERSIÓN EXPLÍCITA (DE CADENA A NÚMERO)
// -----------------------------------------------------
console.log("EJERCICIO 4: DE CADENA A NÚMERO");

let x = "123";
let y = "45.6";
let z = "Hola";

console.log(Number(x));      // 123
console.log(parseInt(y));    // 45
console.log(parseFloat(y));  // 45.6
console.log(Number(z));      // NaN (No es un número)
console.log("--------------------------------");

// Explicación:
// Number() convierte todo el valor completo a número (puede manejar decimales)
// parseInt() convierte solo la parte entera
// parseFloat() convierte números con decimales
// "Hola" produce NaN porque no se puede convertir


// -----------------------------------------------------
// EJERCICIO 5: DE NÚMERO A CADENA
// -----------------------------------------------------
console.log("EJERCICIO 5: DE NÚMERO A CADENA");

let num = 250;
console.log(String(num));       // "250"
console.log(num.toString());    // "250"
console.log("--------------------------------");

// Ambos métodos convierten el número a texto (string).
// String(num) es una función global.
// num.toString() es un método del objeto Number.