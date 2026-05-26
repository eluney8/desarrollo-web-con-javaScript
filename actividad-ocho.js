const notas = [5, 9, 3, 7, 8];
let suma = 0;
for (let i = 0; i < notas.length; i++) {
  suma = suma + notas[i];
}

let promedio = suma / notas.length;

let estado = promedio >= 6 ? "Aprobado" : "Desaprobado";

console.log("Promedio: " + promedio);
console.log("Estado: " + estado);
