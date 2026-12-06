import {ArrowLeft, ArrowRight} from 'lucide-react';
import {BRAND_ASSETS, STORY_CHAPTERS} from '../data/catalog';
import {ResilientImage} from './ResilientImage';

interface BrandStoryPageProps {
  onBackToCollection: () => void;
  onViewTokyoStore: () => void;
}

export function BrandStoryPage({
  onBackToCollection,
  onViewTokyoStore,
}: BrandStoryPageProps) {
  return (
    <main className="bg-[#FAF9F7]">
      {/* Story Hero Header */}
      <section className="border-b border-[#E6E2DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-20">
          <button
            type="button"
            onClick={onBackToCollection}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6B6661] hover:text-[#1A1918] transition-colors mb-10 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Вернуться в магазин</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <p className="text-[13px] text-[#6B6661] mb-3">
                История дома · Основан в Токио в 2019 году
              </p>
              <h1
                className="font-display text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.08] text-[#1A1918] mb-6"
                style={{textWrap: 'balance'}}
              >
                Философия светлой формы и честного ремесла{' '}
                <span className="font-brand text-[clamp(2.3rem,4.2vw,3.6rem)] font-normal ml-1">
                  Narz
                </span>
              </h1>
              <p className="text-[16px] leading-[1.75] text-[#524E49] max-w-[58ch]">
                Мы создаём одежду, которая не спорит с человеком. Вместо сложных
                орнаментов и тёмного контраста — спокойные оттенки известняка,
                экрю и тёплого песка, выверенные пропорции и натуральные японские
                ткани, раскрывающиеся в движении.
              </p>
            </div>

            {/* Brand Silhouette Emblem Card (User's Uploaded Emblem) */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFFFFF] border border-[#E6E2DC] p-8 sm:p-10 flex flex-col items-center text-center">
                <div className="w-40 h-48 flex items-center justify-center mb-6 overflow-hidden">
                  <ResilientImage
                    src={BRAND_ASSETS.emblem}
                    alt="Фирменный символ силуэта бренда Narz"
                    className="w-full h-full object-contain invert mix-blend-multiply"
                    fallbackLabel="Силуэт Narz"
                  />
                </div>
                <p className="font-brand text-[24px] text-[#1A1918] mb-2">Narz</p>
                <p className="text-[13px] leading-[1.6] text-[#6B6661] max-w-[30ch]">
                  Фирменная эмблема силуэта: две цельные линии, отражающие
                  равновесие между осанкой и свободой кроя.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Lookbook Banner */}
      <section className="border-b border-[#E6E2DC] bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 bg-[#EFECE6] min-h-[320px] overflow-hidden">
              <ResilientImage
                src={BRAND_ASSETS.tokyoStorefront}
                alt="Флагманский дом Narz на улице Тюо-дори в центральной части Токио"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-[13px] text-[#6B6661] mb-2">
                  Происхождение · Гинза, Токио
                </p>
                <h2 className="font-display text-[30px] sm:text-[34px] font-medium leading-[1.15] text-[#1A1918] mb-5">
                  Почему именно центр Токио
                </h2>
                <p className="text-[15px] leading-[1.7] text-[#524E49] mb-4">
                  Гинза исторически объединяет строгую японскую портновскую школу
                  и архитектуру нового поколения. Наше ателье на Тюо-дори стало
                  местом, где тишина примерки встречается с ритмом мегаполиса.
                </p>
                <p className="text-[15px] leading-[1.7] text-[#524E49]">
                  В зале нет громкой музыки и лишних деталей — только светлый
                  травертин, дубовые рейлы и естественный дневной свет, в
                  котором честно читается фактура каждой нити.
                </p>
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={onViewTokyoStore}
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1A1918] border-b border-[#1A1918] pb-1 hover:opacity-65 transition-opacity cursor-pointer"
                >
                  <span>Посмотреть адрес и схему в Токио</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chronological Brand Timeline */}
      <section className="border-b border-[#E6E2DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="max-w-xl mb-12">
            <p className="text-[13px] text-[#6B6661] mb-2">Хронология</p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-medium leading-[1.12] text-[#1A1918]">
              Путь от первой выкройки до флагманского дома
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {STORY_CHAPTERS.map((chapter) => (
              <article
                key={chapter.index}
                className="pt-6 border-t border-[#E6E2DC]"
              >
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span className="text-[13px] font-medium text-[#6B6661] tabular-nums">
                    {chapter.index}. {chapter.subtitle}
                  </span>
                  <span className="font-display text-[22px] text-[#1A1918] tabular-nums">
                    {chapter.year}
                  </span>
                </div>
                <h3 className="text-[19px] font-medium text-[#1A1918] mb-2.5">
                  {chapter.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-[#524E49]">
                  {chapter.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Material Craft Pillars */}
      <section className="border-b border-[#E6E2DC] bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-14">
            <div>
              <p className="text-[12px] text-[#6B6661] mb-2">01 · Префектура Айти</p>
              <h3 className="text-[18px] font-medium text-[#1A1918] mb-2">
                Двойная шерсть Бишу
              </h3>
              <p className="text-[14px] leading-[1.65] text-[#524E49]">
                Мягкие воды реки Кисо придают шерсти редкую шелковистость. Мы
                используем двухслойную ткань без клеевого дублирования.
              </p>
            </div>
            <div>
              <p className="text-[12px] text-[#6B6661] mb-2">02 · Префектура Окаяма</p>
              <h3 className="text-[18px] font-medium text-[#1A1918] mb-2">
                Плотный поплин и лён
              </h3>
              <p className="text-[14px] leading-[1.65] text-[#524E49]">
                Длинноволокнистый хлопок ткётся на винтажных челночных станках,
                создавая упругую, дышащую структуру рубашек.
              </p>
            </div>
            <div>
              <p className="text-[12px] text-[#6B6661] mb-2">03 · Префектура Ниигата</p>
              <h3 className="text-[18px] font-medium text-[#1A1918] mb-2">
                Неотбелённый трикотаж
              </h3>
              <p className="text-[14px] leading-[1.65] text-[#524E49]">
                Круговая вязка исключает жёсткие боковые швы, а природный оттенок
                экрю сохраняет эластичность волокна.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-[#E6E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-display text-[24px] text-[#1A1918]">
              Готовы познакомиться с текущей капсулой?
            </p>
            <button
              type="button"
              onClick={onBackToCollection}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#1A1918] text-[#FAF9F7] text-[14px] font-medium rounded-sm hover:bg-[#33302E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Перейти к коллекции</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
