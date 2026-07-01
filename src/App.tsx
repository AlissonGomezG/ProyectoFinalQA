import 'swiper/swiper-bundle.css';
import { useMemo, useState } from 'react';

import ProductGallery from './components/ProductGallery';
import ProductDisplay from './components/ProductDisplay';
import {productos} from './components/producto';
import {Card} from  './components/Card'
import {
    addProductToCart,
    calculateCartTotal,
    calculateProductSubtotal,
    decreaseProductQuantity,
    filterProductsByCategory,
    increaseProductQuantity,
    removeProductFromCart,
    searchProducts,
} from './utils/cartUtils';
import type { CartItem, CategoryFilter } from './utils/cartUtils';

const categoryOptions: CategoryFilter[] = [
    "todos",
    "frutas",
    "verduras",
    "bebidas",
    "limpieza",
    "lacteos",
    "panaderia",
    "snacks",
    "abarrotes",
];

const formatCurrency = (value: number) => `$${value.toFixed(2)}`;

function App() {
    const [selectedProductId, setSelectedProductId] = useState (1);
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("todos");
    const [searchTerm, setSearchTerm] = useState("");
    const [cart, setCart] = useState<CartItem[]>([]);
    const [cartMessage, setCartMessage] = useState("El carrito está vacío");

    const visibleProducts = useMemo(() => {
        const productsByCategory = filterProductsByCategory(productos, categoryFilter);
        return searchProducts(productsByCategory, searchTerm);
    }, [categoryFilter, searchTerm]);

    const selectedProduct =
        visibleProducts.find((producto) => producto.id === selectedProductId) ??
        visibleProducts[0];
    const cartTotal = calculateCartTotal(cart);

    const handleProductSelect = (id: number) => {
        setSelectedProductId(id);
    };

    const handleAddToCart = () => {
        if (!selectedProduct) {
            return;
        }

        setCart((currentCart) => addProductToCart(currentCart, selectedProduct));
        setCartMessage("Producto agregado al carrito. Total del carrito actualizado.");
    };

    const handleIncreaseQuantity = (productId: number) => {
        setCart((currentCart) => increaseProductQuantity(currentCart, productId));
        setCartMessage("Cantidad aumentada. Total del carrito actualizado.");
    };

    const handleDecreaseQuantity = (productId: number) => {
        setCart((currentCart) => decreaseProductQuantity(currentCart, productId));
        setCartMessage("Cantidad disminuida. Total del carrito actualizado.");
    };

    const handleRemoveFromCart = (productId: number) => {
        setCart((currentCart) => {
            const updatedCart = removeProductFromCart(currentCart, productId);
            setCartMessage(
                updatedCart.length === 0
                    ? "Producto eliminado del carrito. El carrito está vacío."
                    : "Producto eliminado del carrito. Total del carrito actualizado."
            );
            return updatedCart;
        });
    };

    return (
        <main>
            <header className= " pb-0.5 pt-3 text-center bg-blue-500 text-white">
                <h1 className='text-3xl font-bold mb-4'>Productos</h1>
            </header>

            <div className= "min-h-screen flex flex-col items-center justify-center p-6 gap-6 bg-slate-50">
                <section className="w-full max-w-sm flex flex-col gap-3">
                    <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                        Buscar producto
                        <input
                            data-testid="search-input"
                            type="search"
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Nombre del producto"
                            className="rounded-lg border border-slate-300 px-3 py-2 font-normal focus:border-blue-500 focus:outline-none"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                        Categoria
                        <select
                            data-testid="category-filter"
                            value={categoryFilter}
                            onChange={(event) => setCategoryFilter(event.target.value as CategoryFilter)}
                            className="rounded-lg border border-slate-300 px-3 py-2 font-normal capitalize focus:border-blue-500 focus:outline-none"
                        >
                            {categoryOptions.map((category) => (
                                <option key={category} value={category}>
                                    {category === "todos" ? "Todos" : category}
                                </option>
                            ))}
                        </select>
                    </label>
                </section>

                {visibleProducts.length === 0 ? (
                    <p data-testid="no-products-message" className="font-semibold text-slate-600">
                        No se encontraron productos
                    </p>
                ) : (
                    <>
                        <Card>
                            <ProductDisplay
                                image={selectedProduct.image}
                                nombre= {selectedProduct.nombre}
                                precio= {selectedProduct.precio}
                                cantidad={selectedProduct.cantidad}
                                categoria={selectedProduct.categoria}
                            />
                            <button
                                data-testid="add-to-cart-button"
                                type="button"
                                onClick={handleAddToCart}
                                className="mx-auto mb-6 block rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
                            >
                                Agregar al carrito
                            </button>
                        </Card>

                        <ProductGallery
                            productos= {visibleProducts}
                            selectedProductId= {selectedProductId}
                            onProductSelect={handleProductSelect}
                        />
                    </>
                )}

                <section className="w-full max-w-sm rounded-xl bg-white p-4 shadow-lg">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <h2 className="text-xl font-bold text-slate-800">Carrito</h2>
                        <p data-testid="cart-total" className="font-bold text-blue-700">
                            Total: {formatCurrency(cartTotal)}
                        </p>
                    </div>

                    <p className="mb-4 text-sm font-medium text-slate-600">{cartMessage}</p>

                    {cart.length === 0 ? (
                        <p data-testid="empty-cart-message" className="text-sm text-slate-500">
                            El carrito está vacío
                        </p>
                    ) : (
                        <ul className="flex flex-col gap-3">
                            {cart.map((item) => (
                                <li
                                    key={item.product.id}
                                    data-testid="cart-item"
                                    className="rounded-lg border border-slate-200 p-3"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="font-semibold text-slate-800">
                                                {item.product.nombre}
                                            </h3>
                                            <p className="text-sm text-slate-500">
                                                Subtotal: {formatCurrency(calculateProductSubtotal(item.product, item.quantity))}
                                            </p>
                                        </div>

                                        <button
                                            data-testid="remove-cart-item-button"
                                            type="button"
                                            onClick={() => handleRemoveFromCart(item.product.id)}
                                            className="rounded-md bg-red-50 px-2 py-1 text-sm font-semibold text-red-700 hover:bg-red-100"
                                        >
                                            Eliminar
                                        </button>
                                    </div>

                                    <div className="mt-3 flex items-center gap-3">
                                        <button
                                            data-testid="decrease-quantity-button"
                                            type="button"
                                            onClick={() => handleDecreaseQuantity(item.product.id)}
                                            className="h-8 w-8 rounded-md border border-slate-300 font-bold text-slate-700 hover:bg-slate-100"
                                        >
                                            -
                                        </button>
                                        <span className="min-w-8 text-center font-semibold">
                                            {item.quantity}
                                        </span>
                                        <button
                                            data-testid="increase-quantity-button"
                                            type="button"
                                            onClick={() => handleIncreaseQuantity(item.product.id)}
                                            className="h-8 w-8 rounded-md border border-slate-300 font-bold text-slate-700 hover:bg-slate-100"
                                        >
                                            +
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>

        </main>
    );

    

}

export default App
