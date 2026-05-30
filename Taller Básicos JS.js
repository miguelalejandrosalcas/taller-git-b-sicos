const prompt = require('prompt-sync')();

// // Ejercicio 1

// let total = parseInt(prompt("¿Cuánto es el total de la compra?"));
// let porcentaje = parseInt(prompt("Digite por favor el porcentaje de la propina que desea dar: "));

// function calcularPropina (total, porcentaje) {
//     porcentaje = porcentaje / 100;
//     total = total + (total * porcentaje);
//     return total;
// }

// calcularPropina(total, porcentaje);



// // Ejercicio 2

// let arrayContrasena = [];
// let contrasena = prompt(`Digite su contraseña por favor: `);

// function validarContrasena(contrasena) {
//     if(contrasena.length >= 8) {
//         for (let i = 0; i < contrasena.length; i++) {

//         }
//     }
// }


// // Ejercicio 3
//                     [           0             ,                   1           ]
// const inventario = [{ nombre: "Camisa", precio: 20}, { nombre: "Zapatos", precio: 50}]

// function buscarNombre(nombre, inventario) {
//     for (let i = 0; i < inventario.length; i++) {

//         if (inventario[i].nombre === nombre){
//             return inventario[i];
//         }
//     }
//     return null;
// }

// let producto2 = buscarNombre("Camisa", inventario);
// let producto1 = buscarNombre("Zapatos", inventario);
// let producto3 = buscarNombre("Cartera", inventario);
// console.log(producto1);
// console.log(producto2);
// console.log(producto3);



// Ejercicio 4

// let nota = parseFloat(prompt("Digite sus notas separadas cada una por una ,:"))
let notas = prompt("Digite sus notas separadas por comas:");

function calcularPromedio() {

    let notasSeparadas = notas.split(",");
    let suma = 0;

    for (let i = 0; i < notasSeparadas.length; i++) {
        suma += parseFloat(notasSeparadas[i]);
    }

    let promedio = suma / notasSeparadas.length;

    return promedio.toFixed(2);
}

console.log("Promedio:", calcularPromedio());

//calcularPromedio();

// // Ejercicio 5

// const usuarios = [
//     {
//         nombre: "Ana", 
//         edad: 25,
//         pais: "Colombia"
//     },
//     {
//         nombre: "Mario", 
//         edad: 30,
//         pais: "Ecuador"
//     },
//     {
//         nombre: "José", 
//         edad: 20,
//         pais: "Colombia"
//     },
//     {
//         nombre: "José", 
//         edad: 16,
//         pais: "Colombia"
//     }
// ]


// let usuarioMayoresDeEdad = [];

// function filtrarUsuarios(usuarios, edadMinima) {
//     for (let i = 0; i < usuarios.length; i++) {
//         if(usuarios[i].edad >= edadMinima) {
//             console.log("Cumple con la edad mínima para poder entrar y tomar alcohol y meter vicio");   
//             usuarioMayoresDeEdad.push(usuarios);
//         }
//         else {
//             console.log("No cumple con la edad mínima.");
//         }
//     }
//     return usuarioMayoresDeEdad;
// }

// let usuario = filtrarUsuarios(usuarios, 18);

// // function sumar (a, b) {
// //     return a + b
// // }

// // console.log(sumar(3, 6));

// console.log();
// console.log();
// console.log();


// // Ejercicio 6 

// let text = prompt("Digite un texto por favor:")
// let palabras; // = [];

// function contarPalabras(text) {
//     palabras = text.split(" ");
//     return palabras.length;
// }

// let mostrarpalabras = contarPalabras(text);
// console.log(mostrarpalabras);
// console.log();
// console.log();
// console.log();

// // Ejercicio 7


// let saldo = parseInt(prompt("Digite su saldo actual en su cuenta por favor: $"));
// let monto = parseInt(prompt("Digite el monto que desea retirar por favor: $"));

// function retirarDinero(saldo, monto) {
//     if (saldo >= monto && monto > 0) {
//         nuevoSaldo = saldo - monto;
//         console.log("Su nuevo saldo es $" + nuevoSaldo);  
//         return nuevoSaldo;      
//     }
//     else {
//         console.log("Fondos insuficientes")
//     }
// }

// let cajero = retirarDinero(saldo, monto);
// console.log();
// console.log();
// console.log();


// // Ejercicio 8

// let USD = 4000;
// let EUR = 5000;

// let montoSaldo = parseInt(prompt("Digite el monto que desea convertir: $"));
// console.log();
// console.log("Elije el tipo de moneda al cual desea convertir su saldo");
// let monedaDestino = prompt("Digite USD o EUR por favor: ")

// function convertirMoneda(montoSaldo, monedaDestino) {
//     if (monedaDestino == "USD") {
//         calculoConversion = montoSaldo / USD;
//         console.log("El monto convertido a dólares es: $" + calculoConversion);
//         return calculoConversion;
//     }
//     if (monedaDestino == "EUR") {
//         calculoConversion = montoSaldo / EUR;
//         console.log("El monto convertido a euros es: $" + calculoConversion);
//         return calculoConversion;
//     }
// }

// convertirMoneda(montoSaldo, monedaDestino);

