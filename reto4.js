function obtenerMayorYMenor(numeros) {
  let mayor = Math.max(...numeros);
  let menor = Math.min(...numeros);

  return { mayor, menor };
}


let arreglo = [10, 5, 8, 20, 3];
let resultado = obtenerMayorYMenor(arreglo);

console.log("El número mayor es:", resultado.mayor);
console.log("El número menor es:", resultado.menor);