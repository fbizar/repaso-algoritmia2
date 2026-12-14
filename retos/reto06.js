// ------------ Reto 6 - inventario con métodos ------------
const inventario = [
  { codigo: "P-001", nombre: "Cuaderno argollado", categoria: "cuadernos", precio: 8500, stock: 12 },
  { codigo: "P-002", nombre: "Lápiz HB", categoria: "escritura", precio: 1200, stock: 40 },
  { codigo: "P-003", nombre: "Borrador de nata", categoria: "escritura", precio: 800, stock: 3 },
  { codigo: "P-004", nombre: "Colores x12", categoria: "arte", precio: 14500, stock: 0 },
  { codigo: "P-005", nombre: "Regla 30 cm", categoria: "geometria", precio: 2500, stock: 7 },
  { codigo: "P-006", nombre: "Block iris", categoria: "arte", precio: 6000, stock: 4 }
];

// Stock < 5
inventario.filter( p => p.stock < 5).forEach(p => console.log(`Reabastecer: ${p.nombre} (${p.stock})`));

// Nombres de productos de categoría "arte"
console.log(inventario.filter(p => p.categoria === "arte").map( p => p.nombre));

// Nombre de P-004
console.log(inventario.find(p => p.codigo === "P-004").nombre);

// Algún producto con stock 0?
console.log(inventario.some(p => p.stock === 0));

// Total unidades (igual que reto05)
console.log("Total de unidades:",inventario.reduce((totalStock,p) => totalStock + p.stock,0));

// Valor del inventario (precio * stock)
console.log("Valor del inventario: $",inventario.reduce((totalValor,p)=> totalValor + (p.precio * p.stock),0));

// Ordenar copia del inventario de menor a mayor (precios), saca nombre con map y join " < " para transformar en string.
console.log([...inventario].sort((a,b)=> a.precio-b.precio).map(p => p.nombre).join(" < "));

// Imprime primer producto para ver si cambio el original
console.log(inventario[0].nombre);

// ¿Qué versión te parece más fácil de leer y por qué? | Reto 05 vs Reto 06 (this)
// Esta versión con los métodos me parece más fácil de leer debido a que es más simplificada que la del reto 5.
// Solo debo enfocarme en los valores y no tanto en construir ciclos o inicializar variables.