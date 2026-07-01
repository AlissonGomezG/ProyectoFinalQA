import type { Producto } from "./producto";

interface ProductoThumbnailProps {
  producto: Producto;
  selectedProductId: number;
  onSelect: (id: number) => void;
}

function ProductoThumbnail({
  producto,
  selectedProductId,
  onSelect,
}: ProductoThumbnailProps) {
  const isSelected = producto.id === selectedProductId;
  const borderClass = isSelected ? "border-blue-500" : "border-gray-300";

  return (
    <div
      data-testid="product-thumbnail"
      onClick={() => onSelect(producto.id)}
      className={`shrink-0 w-24 h-12 overflow-hidden ${borderClass} cursor-pointer flex items-center justify-center bg-white rounded-lg border-2`}
    >
      <h3 className="text-center">{producto.nombre}</h3>
    </div>
  );
}

export default ProductoThumbnail;