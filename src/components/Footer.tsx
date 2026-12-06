import {BRAND_ASSETS} from '../data/catalog';
import {ResilientImage} from './ResilientImage';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateStory: () => void;
}

export function Footer({onNavigateHome, onNavigateStory}: FooterProps) {
  return (
    <footer className="bg-[#FAF9F7] text-[#524E49]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-[#E6E2DC]">
          <div className="md:col-span-5 flex items-start gap-5">
            <div className="w-12 h-14 shrink-0 overflow-hidden">
              <ResilientImage
                src={BRAND_ASSETS.emblem}
                alt="Эмблема Narz"
                className="w-full h-full object-contain invert mix-blend-multiply"
                fallbackLabel="Narz"
              />
            </div>
            <div>
              <p className="font-brand text-[26px] leading-none text-[#1A1918] mb-2">
                Narz
              </p>
              <p className="text-[13px] leading-[1.6] text-[#6B6661] max-w-[34ch]">
                Минималистичная одежда в светлых тонах, созданная в сердце
                Токио. Натуральные ткани и чистая архитектура кроя.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2 text-[13px]">
            <p className="font-medium text-[#1A1918] mb-2">Разделы</p>
            <div className="flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={() => onNavigateHome('collection')}
                className="hover:text-[#1A1918] transition-colors cursor-pointer"
              >
                Коллекция
              </button>
              <button
                type="button"
                onClick={onNavigateStory}
                className="hover:text-[#1A1918] transition-colors cursor-pointer"
              >
                История бренда
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('tokyo-flagship')}
                className="hover:text-[#1A1918] transition-colors cursor-pointer"
              >
                Флагман в Токио
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-1.5 text-[13px]">
            <p className="font-medium text-[#1A1918] mb-2">Флагман Гинза</p>
            <p>4-6-12 Ginza, Chuo-ku</p>
            <p>Tokyo 104-0061, Япония</p>
            <p className="tabular-nums text-[#6B6661] pt-1">
              Ежедневно · 11:00 — 20:00
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#6B6661]">
          <p>© 2026 Narz Tokyo. Все права защищены.</p>
          <p>Гинза 4-тёмэ · Центр Токио</p>
        </div>
      </div>
    </footer>
  );
}
