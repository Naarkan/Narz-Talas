import {Menu, ShoppingBag, X} from 'lucide-react';
import {useState} from 'react';

export type PageView = 'home' | 'story';

interface HeaderProps {
  activePage: PageView;
  cartCount: number;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateStory: () => void;
  onOpenCart: () => void;
}

export function Header({
  activePage,
  cartCount,
  onNavigateHome,
  onNavigateStory,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F7]/95 backdrop-blur-sm border-b border-[#E6E2DC]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (single line, Pacifico) */}
        <button
          type="button"
          onClick={() => handleLinkClick(() => onNavigateHome())}
          className="font-brand text-[28px] leading-none text-[#1A1918] hover:opacity-75 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1"
          aria-label="Narz — На главную"
        >
          Narz
        </button>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#5A5550]"
          aria-label="Основная навигация"
        >
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer ${
              activePage === 'home'
                ? 'text-[#1A1918] border-[#1A1918]'
                : 'border-transparent hover:text-[#1A1918] hover:border-[#C9C3BA]'
            }`}
          >
            Главная
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('collection')}
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#1A1918] hover:border-[#C9C3BA] transition-colors duration-150 cursor-pointer"
          >
            Коллекция
          </button>
          <button
            type="button"
            onClick={onNavigateStory}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer ${
              activePage === 'story'
                ? 'text-[#1A1918] border-[#1A1918]'
                : 'border-transparent hover:text-[#1A1918] hover:border-[#C9C3BA]'
            }`}
          >
            История бренда
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('tokyo-flagship')}
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#1A1918] hover:border-[#C9C3BA] transition-colors duration-150 cursor-pointer"
          >
            Бутик в Токио
          </button>
        </nav>

        {/* Zone 3: 1 primary action (Cart) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-4 py-2 min-h-[40px] bg-[#1A1918] text-[#FAF9F7] text-[13px] font-medium rounded-sm hover:bg-[#33302E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`Открыть корзину, товаров: ${cartCount}`}
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            <span>Корзина</span>
            <span className="tabular-nums opacity-85">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1A1918] border border-[#E6E2DC] rounded-sm hover:bg-[#F2F0EC] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6E2DC] bg-[#FAF9F7] px-5 py-4 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome())}
            className="text-left py-3 text-[15px] font-medium text-[#1A1918] border-b border-[#EFECE6]"
          >
            Главная
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('collection'))}
            className="text-left py-3 text-[15px] font-medium text-[#1A1918] border-b border-[#EFECE6]"
          >
            Коллекция
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateStory)}
            className="text-left py-3 text-[15px] font-medium text-[#1A1918] border-b border-[#EFECE6]"
          >
            История бренда
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('tokyo-flagship'))}
            className="text-left py-3 text-[15px] font-medium text-[#1A1918]"
          >
            Бутик в Токио
          </button>
        </div>
      )}
    </header>
  );
}
