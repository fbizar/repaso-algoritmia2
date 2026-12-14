// ------------ Reto 7 - clase Producto ------------
class Producto {
  constructor(codigo, nombre, precio, stock) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  describir() {
    return `${this.codigo} | ${this.nombre} | $${this.precio} | ${this.stock} uds`;
  }

  estaDisponible() {
    return this.stock > 0;
  }

  vender(cantidad){
    if (cantidad > this.stock) 
        throw new Error(`Stock insuficiente de ${this.nombre}: hay ${this.stock}`);
    return this.stock -= cantidad;
  }
}

// Instancias de @Producto
const cuaderno = new Producto("P-001","Cuaderno argollado",8500,12);
const lapiz = new Producto("P-002","Lápiz HB",1200,40);
const colores = new Producto("P-004","Colores x12",14500,0);

// Imprimir instancias
console.log(cuaderno.describir());
console.log(colores.describir());
console.log(cuaderno.vender(2));
console.log(lapiz.stock);

try {
    colores.vender(1);
} catch (error) {
    console.log(`Error: ${error.message}`);
}

// Imprime nombres de productos disponibles
const catalogo = [cuaderno, lapiz, colores];
console.log(catalogo.filter(p => p.estaDisponible()).map(p => p.nombre));

/**
¿Qué diferencia hay entre clase e instancia? 

La diferencia de una clase y una instancia es que la clase es una plantilla para crear objetos que guarda los datos que uno desea,
mientras que la instancia es el objeto o espacio de memoria que se creó usando la clase.

Es como si fuera un formulario, donde la clase es la estructura con todos los campos con su tipo de información que se piensa que va 
a diligenciar el usuario, y la instancia cada una de las respuestas (formulario lleno).

 **/