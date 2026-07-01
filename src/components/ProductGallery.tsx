import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";

import type { Producto } from "./producto";
import ProductoThumbnail from "./ProductThumbnail";

interface ProductGalleryProps {
  productos: Producto[];
  selectedProductId: number;
  onProductSelect: (id: number) => void;
}

function ProductGallery({
  productos,
  selectedProductId,
  onProductSelect,
}: ProductGalleryProps) {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    <div className="flex gap-2 items-center max-w-sm w-full pb-2">
      <button
        onClick={() => swiperInstance?.slidePrev()}
        className="text-blue-700 text-5xl px-1 shrink-0"
      >
        &#8249;
      </button>

      <Swiper
        className="flex gap-3 justify-center overflow-x-auto w-full"
        slidesPerView={3}
        loop={true}
        onSwiper={(swiper: SwiperType) => setSwiperInstance(swiper)}
      >
        {productos.map((producto) => (
          <SwiperSlide key={producto.id}>
            <ProductoThumbnail
              producto={producto}
              selectedProductId={selectedProductId}
              onSelect={onProductSelect}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        onClick={() => swiperInstance?.slideNext()}
        className="text-blue-700 text-5xl px-1 shrink-0"
      >
        &#8250;
      </button>
    </div>
  );
}

export default ProductGallery;