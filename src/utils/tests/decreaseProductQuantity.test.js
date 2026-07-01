const decreaseProductQuantity = (cart, productId) => {
  return cart
    .map((item) =>
      item.product.id === productId
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
    .filter((item) => item.quantity > 0);
};

const arroz = {
  id: 1,
  nombre: "Arroz",
  precio: 10,
  categoria: "abarrotes",
};

const cafe = {
  id: 2,
  nombre: "Café",
  precio: 5,
  categoria: "bebidas",
};

test("1. disminuye la cantidad de un producto en una unidad", () => {
  const cart = [
    {
      product: arroz,
      quantity: 3,
    },
  ];

  const resultado = decreaseProductQuantity(cart, 1);

  expect(resultado[0].quantity).toBe(2);
});

test("2. elimina el producto cuando la cantidad llega a cero", () => {
  const cart = [
    {
      product: arroz,
      quantity: 1,
    },
  ];

  const resultado = decreaseProductQuantity(cart, 1);

  expect(resultado).toEqual([]);
});

test("3. no modifica productos con un id diferente", () => {
  const cart = [
    {
      product: arroz,
      quantity: 3,
    },
    {
      product: cafe,
      quantity: 2,
    },
  ];

  const resultado = decreaseProductQuantity(cart, 1);

  expect(resultado[1].quantity).toBe(2);
});

test("4. disminuye únicamente el producto indicado", () => {
  const cart = [
    {
      product: arroz,
      quantity: 4,
    },
    {
      product: cafe,
      quantity: 3,
    },
  ];

  const resultado = decreaseProductQuantity(cart, 2);

  expect(resultado[0].quantity).toBe(4);
  expect(resultado[1].quantity).toBe(2);
});

test("5. retorna un carrito vacío si recibe un carrito vacío", () => {
  expect(decreaseProductQuantity([], 1)).toEqual([]);
});

test("6. no cambia el carrito si el id no existe", () => {
  const cart = [
    {
      product: arroz,
      quantity: 2,
    },
  ];

  const resultado = decreaseProductQuantity(cart, 99);

  expect(resultado).toEqual(cart);
});

test("7. conserva la información del producto", () => {
  const cart = [
    {
      product: arroz,
      quantity: 3,
    },
  ];

  const resultado = decreaseProductQuantity(cart, 1);

  expect(resultado[0].product).toEqual(arroz);
});

test("8. no modifica el carrito original", () => {
  const cart = [
    {
      product: arroz,
      quantity: 3,
    },
  ];

  const copia = JSON.parse(JSON.stringify(cart));

  decreaseProductQuantity(cart, 1);

  expect(cart).toEqual(copia);
});

test("9. elimina solo el producto que llega a cero", () => {
  const cart = [
    {
      product: arroz,
      quantity: 1,
    },
    {
      product: cafe,
      quantity: 2,
    },
  ];

  const resultado = decreaseProductQuantity(cart, 1);

  expect(resultado).toHaveLength(1);
  expect(resultado[0].product.id).toBe(2);
});

test("10. no debe aceptar una cantidad negativa", () => {
  const cart = [
    {
      product: arroz,
      quantity: -1,
    },
  ];

  expect(() => decreaseProductQuantity(cart, 1)).toThrow(
    "La cantidad no puede ser negativa"
  );
});