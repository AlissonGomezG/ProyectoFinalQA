const searchProducts = (products, searchTerm) => {
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

  if (!normalizedSearchTerm) {
    return products;
  }

  return products.filter((product) =>
    product.nombre.toLowerCase().includes(normalizedSearchTerm)
  );
};

const productos = [
  {
    id: 1,
    nombre: "Arroz",
    precio: 10,
    categoria: "abarrotes",
  },
  {
    id: 2,
    nombre: "Aceite",
    precio: 15,
    categoria: "abarrotes",
  },
  {
    id: 3,
    nombre: "Banano",
    precio: 3,
    categoria: "frutas",
  },
];

test("1. encuentra un producto por nombre exacto", () => {
  expect(searchProducts(productos, "Arroz")).toEqual([productos[0]]);
});

test("2. encuentra un producto usando minúsculas", () => {
  expect(searchProducts(productos, "arroz")).toEqual([productos[0]]);
});

test("3. encuentra un producto usando mayúsculas", () => {
  expect(searchProducts(productos, "ARROZ")).toEqual([productos[0]]);
});

test("4. encuentra productos por texto parcial", () => {
  expect(searchProducts(productos, "a")).toHaveLength(3);
});

test("5. ignora espacios al inicio y al final", () => {
  expect(searchProducts(productos, "  Aceite  ")).toEqual([productos[1]]);
});

test("6. retorna todos los productos si la búsqueda está vacía", () => {
  expect(searchProducts(productos, "")).toEqual(productos);
});

test("7. retorna todos los productos si solo hay espacios", () => {
  expect(searchProducts(productos, "   ")).toEqual(productos);
});

test("8. retorna un arreglo vacío si no encuentra coincidencias", () => {
  expect(searchProducts(productos, "Leche")).toEqual([]);
});

test("9. funciona con una lista vacía", () => {
  expect(searchProducts([], "Arroz")).toEqual([]);
});

test("10. maneja un término de búsqueda nulo", () => {
  expect(searchProducts(productos, null)).toEqual(productos);
});