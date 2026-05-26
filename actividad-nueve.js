const nota = [2 ,2 , 9, 9, 9];
const nombre = "Juan Martinez";
let suma = 0;
for ( let i = 0; i < nota.length; i++) {
    suma = suma + nota[i];
}

let promedio = suma / nota.length;

if (promedio <6 ) {
    console.log(`Nombre del alumno: ${nombre} Promedio: ${promedio} ¡Desaprobado!`);
} else if (promedio <=6 ) {
    console.log(`Nombre del alumno: ${nombre} Promedio: ${promedio} ¡Aprobado!`);
} else {
    console.log(`Nombre del alumno: ${nombre} Promedio: ${promedio} ¡Muy Bueno!`);
}
