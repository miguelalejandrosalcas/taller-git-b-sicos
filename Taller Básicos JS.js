const prompt = require('prompt-sync')();

// let total = parseInt(prompt("¿Cuánto es el total de la compra?"));
// let porcentaje = parseInt(prompt("Digite por favor el porcentaje de la propina que desea dar: "));

// function calcularPropina (total, porcentaje) {
//     porcentaje = porcentaje / 100;
//     total = total + (total * porcentaje);
//     return total;
// }

// calcularPropina(total, porcentaje);



// Ejercicio 2

let arrayContrasena = [];
let contrasena = prompt(`Digite su contraseña por favor: `);

function validarContrasena(contrasena) {
    if(contrasena.length >= 8) {
        for (let i = 0; i < contrasena.length; i++) {

        }
    }
}

                    // [           0             ,                   1           ]
const inventario = [{ nombre: "Camisa", precio: 20}, { nombre: "Zapatos", precio: 50}]


function buscarNombre(nombre, inventario) {
    for (let i = 0; i < inventario.length; i++) {

        if (inventario[i].nombre === nombre){
            return inventario[i];
        }
    }
}

let producto = buscarNombre("Hola", inventario);
if (producto == true) {
    
}

let objeto = {
    nombre: "Alejandro",
    numero: "123123123"
}
sfasdfasfasdfasd
// const palabra = "asdfasdfasdf";
// for (i = 0; i < palabra.length; i++) {
//     console.log(palabra[i]);
// }
