// ------------ Reto 4 - producto como objeto ------------
const producto = {
  codigo: "P-001",
  nombre: "Cuaderno argollado",
  precio: 8500,
  stock: 12,
  categoria: "cuadernos",
  proveedor: {
    nombre: "Distribuidora Norte",
    telefono: "604 444 1234"
  },
  describir() {
    return `${this.nombre} (${this.codigo}) - $${this.precio} - ${this.stock} uds`;
  }
};

//Leer
console.log(producto.nombre);
const campo = "categoria";
console.log(producto[campo]);
console.log(producto.proveedor.nombre);

//Modificar
producto.precio = 9000;
producto.color = "azul";

//Consultar
console.log(producto.describir());
console.log("stock" in producto);
console.log(producto.descuento);

//Recorrer
for (const clave in producto){
    const tipo = typeof producto[clave]; 
    if (tipo === 'function' ||
        tipo === 'object'
    ) continue;
    console.log(`${clave}: ${producto[clave]}`);
}

const alias = producto;
alias.stock = 5;
console.log(producto.stock); // predicción: imprime 5

const copia = { ...producto };
copia.stock = 100; // No modifica producto.stock
console.log(producto.stock); // predicción: imprime 5

// alias.stock si modifica producto porque alias se está inicializando como una referencia de producto.
// copia.stock no porque se esta creando una copia de producto usando el spread operator.
