// ---------------- Reto 3 - La caja registradora ------------------
function calcularSubtotal(precio, cantidad) {
    return precio * cantidad;
}
function obtenerPorcentajeDescuento(cantidad){
    if (cantidad >= 10) return 15;
    if (cantidad >= 5 && cantidad <= 9) return 10;

    return 0;
}

function calcularTotal(precio, cantidad){
    const subtotal = calcularSubtotal(precio,cantidad);
    const porcentaje = obtenerPorcentajeDescuento(cantidad);
    const descuento = Math.round(subtotal * porcentaje / 100);

    const base = subtotal - descuento;
    return base + Math.round(base * 0.19);
}

const formatearPesos = (valor) => `$${valor}`;

function validarCantidad(cantidad){
    if (typeof cantidad !== "number") 
        throw Error("La cantidad debe ser un número");

    if (cantidad <= 0) 
        throw new Error("La cantidad debe ser mayor que 0");
}

function venderSeguro(precio, cantidad){
    try {
        validarCantidad(cantidad);
        console.log(`Venta OK: ${formatearPesos(calcularTotal(precio, cantidad))}`)
    } catch (error) {
        console.log(`Venta rechazada: ${error.message}`);
    }
}

venderSeguro(8500, 3);
venderSeguro(2000, 6);
venderSeguro(8500, "3");
venderSeguro(8500, 0);