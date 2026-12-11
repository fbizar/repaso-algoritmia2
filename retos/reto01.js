// -------------- Reto 01 - Ficha y cuenta del producto ---------------
const nombre = "Cuaderno argollado";
const precio = 8_500;
let stock = 12;
const disponible = true;

// Ficha
console.log(`Producto: ${nombre}`);
console.log(`Precio: ${precio}`);
console.log(`Stock: ${stock} unidades`);

// Tipos
console.log(`typeof nombre: ${typeof nombre}`);
console.log(`typeof precio: ${typeof precio}`);
console.log(`typeof disponible: ${typeof disponible}`);

// La cuenta
const cantidad = 3;
let subtotal = precio * cantidad;
let iva = Math.round(subtotal * 0.19);
let total = subtotal + iva;

console.log(`Subtotal: $${subtotal}`);
console.log(`IVA: $${iva}`);
console.log(`Total: $${total}`);

// Actualizar el stock
stock -= cantidad;
console.log(`Stock después de la venta: ${stock}`);

// Cajas
const maxCuadernos = 5;
const cajasLlenas = Math.floor(stock/maxCuadernos);
const cuadernosSueltos = stock % maxCuadernos;

console.log(`Cajas completas: ${cajasLlenas}`);
console.log(`Cuadernos sueltos: ${cuadernosSueltos}`);

// Lógica
const esClienteFrecuente = true;
const envioGratis = esClienteFrecuente || total >= 50_000;

console.log(`¿Envío gratis?: ${envioGratis}`);

// Predice
// "5" + 3 da 53
console.log(`"5" + 3 -> ${"5" + 3}`);
// "5" * 3 da 15
console.log(`"5" * 3 -> ${"5" * 3}`);
// "8500" === 8500 da falso (comprobación estricta)
console.log(`"8500" === 8500 -> ${"8500" === 8500}`);

