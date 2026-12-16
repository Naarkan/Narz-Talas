import {ArrowRight, Check} from 'lucide-react';
import {useEffect, useState} from 'react';
import {BrandStoryPage} from './components/BrandStoryPage';
import {CartDrawer, type CartItem} from './components/CartDrawer';
import {ChatBot} from './components/ChatBot';
import {Footer} from './components/Footer';
import {Header, type PageView} from './components/Header';
import {Hero} from './components/Hero';
import {ProductGrid} from './components/ProductGrid';
import {ProductModal} from './components/ProductModal';
import {ResilientImage} from './components/ResilientImage';
import {TokyoFlagship} from './components/TokyoFlagship';
import {
  BRAND_ASSETS,
  PRODUCTS,
  type GarmentSize,
  type Product,
} from './data/catalog';

const CART_STORAGE_KEY = 'narz-tokyo-cart-v1';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  // Open the cart right away when the customer returns from Stripe Checkout.
  const [isCartOpen, setIsCartOpen] = useState(() =>
    new URLSearchParams(window.location.search).has('checkout')
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigateHome = (sectionId?: string) => {
    setActivePage('home');
    if (sectionId) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({behavior: 'smooth'});
        }, 40);
      });
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const handleNavigateStory = () => {
    setActivePage('story');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleAddToCart = (product: Product, size: GarmentSize) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? {...item, quantity: item.quantity + 1} : item
        );
      }
      return [...prev, {product, size, quantity: 1}];
    });
    setToastMessage(`Добавлено в корзину: ${product.name} (${size})`);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (
    productId: string,
    size: GarmentSize,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? {...item, quantity: item.quantity + delta}
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: GarmentSize) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#1A1918]">
      <Header
        activePage={activePage}
        cartCount={totalCartCount}
        onNavigateHome={handleNavigateHome}
        onNavigateStory={handleNavigateStory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {activePage === 'story' ? (
        <BrandStoryPage
          onBackToCollection={() => handleNavigateHome('collection')}
          onViewTokyoStore={() => handleNavigateHome('tokyo-flagship')}
        />
      ) : (
        <main className="flex-1">
          <Hero
            onExploreCollection={() => handleNavigateHome('collection')}
            onOpenStory={handleNavigateStory}
          />

          <ProductGrid
            products={PRODUCTS}
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleAddToCart}
          />

          {/* Compact Story Teaser Bridge between Collection & Tokyo Flagship */}
          <section className="py-16 lg:py-20 bg-[#FFFFFF] border-b border-[#E6E2DC]">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-3 flex justify-start md:justify-center">
                <div className="w-28 h-32 p-3 border border-[#E6E2DC] bg-[#FAF9F7] flex items-center justify-center">
                  <ResilientImage
                    src={BRAND_ASSETS.emblem}
                    alt="Эмблема силуэта Narz"
                    className="w-full h-full object-contain invert mix-blend-multiply"
                    fallbackLabel="Narz"
                  />
                </div>
              </div>
              <div className="md:col-span-6">
                <p className="text-[12px] text-[#6B6661] mb-2">
                  Наследие ателье · С 2019 года
                </p>
                <h2 className="font-display text-[28px] sm:text-[32px] font-medium leading-[1.18] text-[#1A1918] mb-3">
                  История создания{' '}
                  <span className="font-brand text-[30px] mx-0.5">Narz</span>
                </h2>
                <p className="text-[14px] leading-[1.7] text-[#524E49]">
                  Как маленькая студия в Токио объединила ткацкие традиции Бишу,
                  Окаямы и Ниигаты вокруг светлой минималистичной палитры.
                </p>
              </div>
              <div className="md:col-span-3 flex md:justify-end">
                <button
                  type="button"
                  onClick={handleNavigateStory}
                  className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] bg-[#FAF9F7] border border-[#1A1918] text-[#1A1918] text-[13px] font-medium rounded-sm hover:bg-[#1A1918] hover:text-[#FAF9F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Читать историю</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          <TokyoFlagship />
        </main>
      )}

      <Footer
        onNavigateHome={handleNavigateHome}
        onNavigateStory={handleNavigateStory}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseCollection={() => handleNavigateHome('collection')}
      />

      <ChatBot />

      {toastMessage && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-40 px-4 py-3 bg-[#1A1918] text-[#FAF9F7] text-[13px] flex items-center gap-2 shadow-lg rounded-sm"
        >
          <Check className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
