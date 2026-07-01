const calculateProductSubtotal = (product, quantity) => {
  return product.precio * quantity;
};

const calculateCartTotal = (cart) => {
  return cart.reduce(
    (total, item) =>
      total + calculateProductSubtotal(item.product, item.quantity),
    0
  );
};

const productoBase = {
  id: 1,
  nombre: "Arroz",
  precio: 10,
  image: "arroz.webp",
  cantidad: 20,
  categoria: "abarrotes",
};

test("1. retorna 0 cuando el carrito está vacío", () => {
  expect(calculateCartTotal([])).toBe(0);
});

test("2. calcula un producto con cantidad 1", () => {
  const cart = [
    {
      product: productoBase,
      quantity: 1,
    },
  ];

  expect(calculateCartTotal(cart)).toBe(10);
});

test("3. multiplica correctamente el precio por la cantidad", () => {
  const cart = [
    {
      product: productoBase,
      quantity: 3,
    },
  ];

  expect(calculateCartTotal(cart)).toBe(30);
});

test("4. calcula el total de varios productos", () => {
  const aceite = {
    id: 2,
    nombre: "Aceite",
    precio: 15,
    image: "aceite.webp",
    cantidad: 10,
    categoria: "abarrotes",
  };

  const cart = [
    {
      product: productoBase,
      quantity: 2,
    },
    {
      product: aceite,
      quantity: 1,
    },
  ];

  expect(calculateCartTotal(cart)).toBe(35);
});

test("5. calcula correctamente precios decimales", () => {
  const productoDecimal = {
    ...productoBase,
    precio: 10.99,
  };

  const cart = [
    {
      product: productoDecimal,
      quantity: 2,
    },
  ];

  expect(calculateCartTotal(cart)).toBeCloseTo(21.98);
});

test("6. calcula correctamente cantidades grandes", () => {
  const cart = [
    {
      product: productoBase,
      quantity: 100,
    },
  ];

  expect(calculateCartTotal(cart)).toBe(1000);
});

test("7. retorna 0 cuando la cantidad es 0", () => {
  const cart = [
    {
      product: productoBase,
      quantity: 0,
    },
  ];

  expect(calculateCartTotal(cart)).toBe(0);
});

test("8. calcula productos con diferentes precios y cantidades", () => {
  const cafe = {
    id: 2,
    nombre: "Café",
    precio: 5,
    image: "cafe.webp",
    cantidad: 20,
    categoria: "bebidas",
  };

  const cart = [
    {
      product: productoBase,
      quantity: 2,
    },
    {
      product: cafe,
      quantity: 4,
    },
  ];

  expect(calculateCartTotal(cart)).toBe(40);
});

test("9. no modifica el carrito original", () => {
  const cart = [
    {
      product: productoBase,
      quantity: 2,
    },
  ];

  const copia = JSON.parse(JSON.stringify(cart));

  calculateCartTotal(cart);

  expect(cart).toEqual(copia);
});

test("10. no debe aceptar cantidades negativas", () => {
  const cart = [
    {
      product: productoBase,
      quantity: -2,
    },
  ];

  expect(() => calculateCartTotal(cart)).toThrow(
    "La cantidad no puede ser negativa"
  );
});