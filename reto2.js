/* Reto 2: Promedio de notas */

const notas = [3.5, 4.2, 2.8, 5.0, 3.9]; 

function calcularPromedio(arr) {
  let suma = 0;

  for (let i = 0; i < arr.length; i++) {
    suma += arr[i];
  }

  const promedio = suma / arr.length;
  return promedio.toFixed(2); 
}

console.log("Promedio de notas:", calcularPromedio(notas));
