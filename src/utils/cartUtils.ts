import type { Producto, ProductCategory } from "../components/producto";

export type CategoryFilter = ProductCategory | "todos";

export interface CartItem {
    product: Producto;
    quantity: number;
}

export function calculateProductSubtotal(product: Producto, quantity: number): number {
    return product.precio * quantity;
}

export function calculateCartTotal(cart: CartItem[]): number {
    return cart.reduce(
        (total, item) => total + calculateProductSubtotal(item.product, item.quantity),
        0
    );
}

export function filterProductsByCategory(
    products: Producto[],
    category: CategoryFilter
): Producto[] {
    if (category === "todos") {
        return products;
    }

    return products.filter((product) => product.categoria === category);
}

export function searchProducts(products: Producto[], searchTerm: string): Producto[] {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    if (!normalizedSearchTerm) {
        return products;
    }

    return products.filter((product) =>
        product.nombre.toLowerCase().includes(normalizedSearchTerm)
    );
}

export function addProductToCart(cart: CartItem[], product: Producto): CartItem[] {
    const existingItem = cart.find((item) => item.product.id === product.id);

    if (existingItem) {
        return increaseProductQuantity(cart, product.id);
    }

    return [...cart, { product, quantity: 1 }];
}

export function removeProductFromCart(cart: CartItem[], productId: number): CartItem[] {
    return cart.filter((item) => item.product.id !== productId);
}

export function increaseProductQuantity(cart: CartItem[], productId: number): CartItem[] {
    return cart.map((item) =>
        item.product.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
    );
}

export function decreaseProductQuantity(cart: CartItem[], productId: number): CartItem[] {
    return cart
        .map((item) =>
            item.product.id === productId
                ? { ...item, quantity: item.quantity - 1 }
                : item
        )
        .filter((item) => item.quantity > 0);
}
