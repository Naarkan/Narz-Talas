import {ArrowRight} from 'lucide-react';
import {BRAND_ASSETS} from '../data/catalog';
import {ResilientImage} from './ResilientImage';

interface HeroProps {
  onExploreCollection: () => void;
  onOpenStory: () => void;
}

export function Hero({onExploreCollection, onOpenStory}: HeroProps) {
  return (
    <section className="border-b border-[#E6E2DC] bg-[#FAF9F7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-2 text-[13px] text-[#6B6661] mb-6">
                <span>Гинза 4-тёмэ, Токио</span>
                <span aria-hidden="true">·</span>
                <span>Одежда и обувь · Все сезоны</span>
              </div>

              <h1
                className="font-display text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1A1918] mb-6"
                style={{textWrap: 'balance'}}
              >
                Тихая архитектура повседневного силуэта
              </h1>

              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#524E49] max-w-[44ch] mb-10">
                Коллекция{' '}
                <span className="font-brand text-[19px] text-[#1A1918] mx-0.5">
                  Narz
                </span>{' '}
                создаётся в центре Токио из неокрашенной шерсти Бишу, летнего
                окаямского льна и натуральной кожи в спокойной светлой палитре.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="inline-flex items-center gap-3 px-6 py-3.5 min-h-[44px] bg-[#1A1918] text-[#FAF9F7] text-[14px] font-medium rounded-sm hover:bg-[#33302E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Смотреть коллекцию</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenStory}
                  className="inline-flex items-center gap-2 py-2.5 text-[14px] font-medium text-[#1A1918] border-b border-[#1A1918] hover:opacity-65 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>История бренда</span>
                </button>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-[#E6E2DC] grid grid-cols-3 gap-4 text-[13px]">
              <div>
                <p className="text-[#6B6661] mb-1">Флагман</p>
                <p className="font-medium text-[#1A1918]">Токио, Гинза</p>
              </div>
              <div>
                <p className="text-[#6B6661] mb-1">Материалы</p>
                <p className="font-medium text-[#1A1918]">100% натуральные</p>
              </div>
              <div>
                <p className="text-[#6B6661] mb-1">Доставка</p>
                <p className="font-medium text-[#1A1918]">По всему миру</p>
              </div>
            </div>
          </div>

          {/* Right Lookbook Photo */}
          <div className="lg:col-span-7">
            <div className="h-full min-h-[340px] lg:min-h-[540px] bg-[#EFECE6] overflow-hidden">
              <ResilientImage
                src={BRAND_ASSETS.heroLookbook}
                alt="Лукбук Narz — модель в светлом шерстяном пальто и широких брюках в токийской галерее"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
