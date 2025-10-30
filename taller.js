/* 
1. ¿Qué significa que JavaScript sea interpretado y tipado dinámico?
JavaScript es interpretado porque el navegador lee y ejecuta el código línea por línea, sin necesidad de compilarlo antes.
Es tipado dinámico porque no se requiere declarar el tipo de dato.
*/

/* 
2. Diferencias entre var, let y const
- var: Tiene alcance global o de función. Puede redeclararse y reasignarse.
- let: Tiene alcance de bloque. No puede redeclararse en el mismo bloque, pero sí reasignarse.
- const: Tiene alcance de bloque. No puede redeclararse ni reasignarse. Se usa para valores constantes.
*/

/* 
3. Operadores aritméticos y de comparación
Aritméticos: + (suma), - (resta), * (multiplicación), / (división), % (módulo)
Comparación: == (igualdad), === (igualdad estricta), != (diferente), !== (diferente estricto), >, <, >=, <=
*/

/* 
4. Tipos de datos primitivos y objetos
Primitivos: string, number, boolean, null, undefined, symbol, bigint
Objetos: estructuras que agrupan datos y funciones.
Ejemplo:
let persona = {
  nombre: "Camilo",
  edad: 18,
};
*/

/* 
5. Funciones: declaración, parámetros, retorno y scope
Una función se declara con la palabra clave function. Puede recibir parámetros, retornar valores y tener un alcance (scope).
Ejemplo:
function saludar(nombre) {
  return "Hola " + nombre;
}
Scope: el contexto donde la variable o función es accesible (global, de bloque, etc.)
*/

/* 
6. Arrays y métodos básicos
Un array es una lista de elementos. Ejemplo:
let frutas = ["Manzana", "Banano"];
Métodos:
- push(): agrega al final
- pop(): elimina el último
- length: devuelve la cantidad de elementos
*/

/* 
7. Objetos literales y la palabra clave this
Un objeto literal se define con llaves {} y contiene propiedades y métodos.
La palabra clave this hace referencia al objeto actual.
Ejemplo:
let jugador = {
  nombre: "Messi",
  saludar: function() {
    console.log("Hola, soy " + this.nombre);
  }
};
/* 2 PUNTO - VARIABLES Y OPERACIONES*/


let a = 10;
let b = 3;

console.log("Suma:", a + b);           
console.log("Resta:", a - b);          
console.log("Multiplicación:", a * b); 
console.log("División:", a / b);       
console.log("Módulo:", a % b);         

/*TIPOS DE DATOS*/

const nombre = "Laura";
const edad = 25;
const activo = true;

console.log("Tipo de nombre:", typeof nombre); 
console.log("Tipo de edad:", typeof edad);     
console.log("Tipo de activo:", typeof activo); 

// ARREGLOS


const frutas = ["Manzana", "Banano", "Pera"];
frutas.push("Fresa"); 

console.log("Frutas:", frutas);               
console.log("Cantidad de frutas:", frutas.length);

//FUNCIÓN BÁSICA

function multiplicar(x, y) {
  return x * y;
}

console.log("Multiplicación de 4 y 5:", multiplicar(4, 5)); 

