import {Plus} from 'lucide-react';
import {useState} from 'react';
import {
  AUDIENCES,
  CATEGORIES,
  formatPrice,
  SEASONS,
  type GarmentSize,
  type Product,
  type ProductCategory,
} from '../data/catalog';
import {ResilientImage} from './ResilientImage';

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: GarmentSize) => void;
}

export function ProductGrid({
  products,
  onSelectProduct,
  onQuickAdd,
}: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Все');
  const [activeAudience, setActiveAudience] = useState<'Все' | 'Мужское' | 'Женское'>(
    'Все'
  );
  const [activeSeason, setActiveSeason] = useState<
    'Все сезоны' | 'Лето' | 'Осень' | 'Зима'
  >('Все сезоны');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, GarmentSize>>({});

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      activeCategory === 'Все' || item.category === activeCategory;

    const matchesAudience =
      activeAudience === 'Все' ||
      item.audience === activeAudience ||
      item.audience === 'Унисекс';

    const matchesSeason =
      activeSeason === 'Все сезоны' ||
      item.season === activeSeason ||
      (item.season === 'Осень / Зима' &&
        (activeSeason === 'Осень' || activeSeason === 'Зима'));

    return matchesCategory && matchesAudience && matchesSeason;
  });

  const getSizeForProduct = (product: Product): GarmentSize =>
    selectedSizes[product.id] ?? product.sizes[1] ?? product.sizes[0];

  const resetFilters = () => {
    setActiveCategory('Все');
    setActiveAudience('Все');
    setActiveSeason('Все сезоны');
  };

  return (
    <section id="collection" className="py-16 lg:py-24 border-b border-[#E6E2DC]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header + Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
          <div>
            <p className="text-[13px] text-[#6B6661] mb-2">
              Все сезоны · Одежда и обувь ателье Токио
            </p>
            <h2
              className="font-display text-[32px] sm:text-[40px] font-medium leading-[1.12] text-[#1A1918]"
              style={{textWrap: 'balance'}}
            >
              Коллекция <span className="font-brand text-[34px] sm:text-[40px] font-normal ml-1">Narz</span>
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2F0EC] rounded-sm"
            role="tablist"
            aria-label="Фильтр по разделам коллекции"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[38px] text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#1A1918] shadow-xs'
                      : 'text-[#6B6661] hover:text-[#1A1918]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Audience & Season Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E6E2DC]">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-1.5" aria-label="Выбор коллекции по полу">
              {AUDIENCES.map((audience) => {
                const isActive = activeAudience === audience;
                return (
                  <button
                    key={audience}
                    type="button"
                    onClick={() => setActiveAudience(audience)}
                    className={`px-3 py-1.5 text-[12px] font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1A1918] text-[#FAF9F7] border-[#1A1918]'
                        : 'bg-transparent text-[#5A5550] border-[#E6E2DC] hover:border-[#1A1918]'
                    }`}
                  >
                    {audience}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5" aria-label="Фильтр по сезону">
              {SEASONS.map((season) => {
                const isActive = activeSeason === season;
                return (
                  <button
                    key={season}
                    type="button"
                    onClick={() => setActiveSeason(season)}
                    className={`px-3 py-1.5 text-[12px] font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1A1918] text-[#FAF9F7] border-[#1A1918]'
                        : 'bg-transparent text-[#5A5550] border-[#E6E2DC] hover:border-[#1A1918]'
                    }`}
                  >
                    {season}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="text-[13px] text-[#6B6661] tabular-nums">
            Показано моделей: {filteredProducts.length}
          </span>
        </div>

        {/* Product Grid or Empty Filter State */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 px-6 bg-[#FFFFFF] border border-[#E6E2DC] text-center">
            <p className="font-display text-[26px] text-[#1A1918] mb-2">
              По выбранным параметрам модели не найдены
            </p>
            <p className="text-[14px] text-[#6B6661] mb-6">
              Обувь в текущей капсуле представлена для осеннего и зимнего сезонов,
              а летняя линейка — в разделе «Летняя одежда».
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 bg-[#1A1918] text-[#FAF9F7] text-[13px] font-medium rounded-sm hover:bg-[#33302E] transition-colors cursor-pointer"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-12">
            {filteredProducts.map((product) => {
              const activeSize = getSizeForProduct(product);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#FFFFFF] border border-[#E6E2DC] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* 4:3 Neutral Studio Photography */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full bg-[#F2F0EC] overflow-hidden cursor-pointer text-left"
                    aria-label={`Подробнее о модели ${product.name}`}
                  >
                    <ResilientImage
                      src={product.image}
                      alt={`${product.name} — ${product.colorName}`}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Uniform Metadata & Actions */}
                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-4 text-[12px] text-[#6B6661] mb-2">
                        <span>
                          {product.category} · {product.audience} · {product.season}
                        </span>
                        <span className="inline-flex items-center gap-1.5 shrink-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-[#D4CFC7]"
                            style={{backgroundColor: product.colorHex}}
                            aria-hidden="true"
                          />
                          {product.colorName}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left text-[17px] font-medium text-[#1A1918] hover:opacity-70 transition-opacity cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <span className="text-[16px] font-medium text-[#1A1918] tabular-nums whitespace-nowrap shrink-0">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                    </div>

                    {/* Size Selector & Quick Add */}
                    <div className="pt-4 border-t border-[#EFECE6] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1" aria-label="Выбор размера">
                        {product.sizes.map((size) => {
                          const selected = activeSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({
                                  ...prev,
                                  [product.id]: size,
                                }))
                              }
                              className={`min-w-8 px-2 h-8 text-[12px] font-medium tabular-nums rounded-sm border transition-colors duration-150 cursor-pointer ${
                                selected
                                  ? 'bg-[#1A1918] text-[#FAF9F7] border-[#1A1918]'
                                  : 'bg-transparent text-[#5A5550] border-[#E6E2DC] hover:border-[#1A1918]'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="px-3.5 py-2 min-h-[38px] text-[13px] font-medium text-[#5A5550] hover:text-[#1A1918] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Детали
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(product, activeSize)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] bg-[#FAF9F7] border border-[#1A1918] text-[#1A1918] text-[13px] font-medium rounded-sm hover:bg-[#1A1918] hover:text-[#FAF9F7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                          <span>В корзину</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
