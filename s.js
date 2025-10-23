//  Reto 1: Calculadora básica //

let num1 = Number(prompt("Ingrese el primer número:"));
let num2 = Number(prompt("Ingrese el segundo número:"));
let operacion = prompt("Ingrese la operación (+, -, *, /)");
let resultado;

if (operacion === "+") resultado = num1 + num2;
else if (operacion === "-") resultado = num1 - num2;
else if (operacion === "*") resultado = num1 * num2;
else if (operacion === "/") resultado = num1 / num2;
else resultado = "Operación no válida";

alert("Resultado: " + resultado);
//  Reto 2: Promedio de notas //
// Arreglo con 5 calificaciones
const calificaciones = [5.0, 4.2, 3.8, 4.5, 5.0];

// Función para calcular el promedio
function calcularPromedio(notas) {
  let suma = 0;
  
  // Sumar todas las calificaciones
  for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
  }
  
  // Calcular el promedio
  const promedio = suma / notas.length;
  
  return promedio;
}
// Calcular el promedio
const promedio = calcularPromedio(calificaciones);

//  Reto 3: Gestor de estudiantes //
const estudiante = {
  nombre: "sebastian",
  edad: 17,
  materias: ["ingles", "español", "quimica"],
  mostrarInfo() {
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Edad: ${this.edad}`);
    console.log(`Materias: ${this.materias.join(", ")}`);
  }
};
estudiante.mostrarInfo();

// Reto 4: Mayor y menor //
function mayorMenor(arr) {
  return {
    mayor: Math.max(...arr),
    menor: Math.min(...arr)
  };
}
console.log("Mayor y menor:", mayorMenor([8, 3, 15, 2, 10]));

// Reto 5: Ingreso de datos //

let nombreU = prompt("Ingrese su nombre:");
let edadU = prompt("Ingrese su edad:");
let telefono = prompt("Ingrese su teléfono:");
let peso = prompt("Ingrese su peso:");

console.log(`Usuario: ${nombreU}, edad: ${edadU}, Teléfono: ${telefono}, Peso: ${peso}`);
// 6. Conversión Implícita//
// Ejercicio 1: Concatenación automática//
let a1 = "10" + 5;
console.log(a1);
console.log(typeof a1);

// Ejercicio 2: Operaciones aritméticas mixtas//
let b1 = "20" - 5;
let c1 = "10" * "2";
let d1 = "50" / "5";
console.log(b1, c1, d1);

// Ejercicio 3: Comparaciones
console.log(5 == "5");   
console.log(5 === "5");  
console.log(false == 0); 
console.log(false === 0);

// 7. Conversión Explícita

// Ejercicio 4: De cadena a número// 
let x = "123";
let y = "45.6";
let z = "Hola";

console.log(Number(x));
console.log(parseInt(y));
console.log(parseFloat(y));
console.log(Number(z));

// Ejercicio 5: De número a cadena
let num = 250;
console.log(String(num));
console.log(num.toString());
