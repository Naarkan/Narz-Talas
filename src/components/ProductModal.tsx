import {Check, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {formatPrice, type GarmentSize, type Product} from '../data/catalog';
import {ResilientImage} from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: GarmentSize) => void;
}

export function ProductModal({product, onClose, onAddToCart}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[1] ?? product.sizes[0]);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const isFootwear = product.category === 'Обувь';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1918]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF9F7] border border-[#E6E2DC] shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#FFFFFF]/90 border border-[#E6E2DC] text-[#1A1918] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          aria-label="Закрыть окно товара"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Studio Gallery */}
          <div className="md:col-span-6 bg-[#F2F0EC] flex items-center justify-center">
            <ResilientImage
              src={product.image}
              alt={`${product.name} — ${product.colorName}`}
              className="w-full h-full min-h-[280px] object-cover"
            />
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="text-[12px] text-[#6B6661] mb-2">
                {product.category} · {product.season} · {product.origin}
              </div>

              <h3
                id="pdp-title"
                className="font-display text-[28px] sm:text-[32px] font-medium leading-[1.15] text-[#1A1918] mb-3"
              >
                {product.name}
              </h3>

              <p className="text-[20px] font-medium text-[#1A1918] tabular-nums mb-5">
                {formatPrice(product.price)}
              </p>

              <p className="text-[14px] leading-[1.65] text-[#524E49] mb-6">
                {product.description}
              </p>

              {/* Color & Material */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3 border-y border-[#E6E2DC] text-[13px] mb-6">
                <div>
                  <span className="text-[#6B6661]">Оттенок: </span>
                  <span className="font-medium text-[#1A1918]">{product.colorName}</span>
                </div>
                <div>
                  <span className="text-[#6B6661]">Состав: </span>
                  <span className="font-medium text-[#1A1918]">{product.material}</span>
                </div>
              </div>

              {/* Size Picker */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-[13px] mb-2.5">
                  <span className="font-medium text-[#1A1918]">Размер</span>
                  <span className="text-[#6B6661]">
                    {isFootwear ? 'Европейская размерная сетка (EU)' : 'Свободный токийский крой'}
                  </span>
                </div>
                <div
                  className={`grid gap-2 ${
                    product.sizes.length === 5
                      ? 'grid-cols-5'
                      : product.sizes.length === 3
                        ? 'grid-cols-3'
                        : 'grid-cols-4'
                  }`}
                >
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`h-11 text-[13px] font-medium tabular-nums rounded-sm border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1A1918] text-[#FAF9F7] border-[#1A1918]'
                            : 'bg-[#FFFFFF] text-[#1A1918] border-[#E6E2DC] hover:border-[#1A1918]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Craft Details */}
              <ul className="space-y-2 text-[13px] text-[#524E49]">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <Check
                      className="w-4 h-4 text-[#1A1918] shrink-0 mt-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedSize);
                onClose();
              }}
              className="w-full py-3.5 px-6 min-h-[46px] bg-[#1A1918] text-[#FAF9F7] text-[14px] font-medium rounded-sm hover:bg-[#33302E] transition-colors cursor-pointer"
            >
              Добавить в корзину · {formatPrice(product.price)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
