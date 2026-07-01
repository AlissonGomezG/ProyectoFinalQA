interface ProductDisplayProps {
    image: string,
    nombre: string,
    precio: number,
    cantidad: number,
    categoria: string
}

function ProductDisplay({image, nombre, precio, cantidad, categoria}: ProductDisplayProps) {
    return (
        <div data-testid="product-card">
            <div className= "w-full max-w-sm rounded-xl mx-auto mt-10 mb-8">
                <div className= "shrink-0 w-full h-72 rounded-xl flex items-center justify-center">
                <img className="w-full h-full object-contain" src={`/imgs/${image}`} alt={nombre} />
                </div>
                <div className="flex flex-col items-start justify-start pl-10 gap-2">
                <h3 className= "text-2xl font-bold max-w-sm">{nombre}</h3>
                <p className= "text-sm max-w-sm">Precio: ${precio}</p>
                <p className= "text-sm max-w-sm">Cantidad: {cantidad}</p>
                <p className= "text-sm max-w-sm capitalize">Categoria: {categoria}</p>
                </div>
            </div>
        </div>
    );
}

export default ProductDisplay;
