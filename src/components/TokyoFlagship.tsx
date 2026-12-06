import {Check, Clock, Compass, MapPin} from 'lucide-react';
import {useState} from 'react';
import {BRAND_ASSETS, TOKYO_LANDMARKS} from '../data/catalog';
import {ResilientImage} from './ResilientImage';

export function TokyoFlagship() {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('narz');
  const [appointmentRequested, setAppointmentRequested] = useState(false);

  const selectedLandmark =
    TOKYO_LANDMARKS.find((item) => item.id === selectedLandmarkId) ??
    TOKYO_LANDMARKS[0];

  return (
    <section id="tokyo-flagship" className="py-16 lg:py-24 bg-[#FAF9F7] border-b border-[#E6E2DC]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2 text-[13px] text-[#6B6661] mb-2">
            <span>Флагманское пространство</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">35.6712° N, 139.7655° E</span>
          </div>
          <h2
            className="font-display text-[32px] sm:text-[42px] font-medium leading-[1.12] text-[#1A1918] mb-4"
            style={{textWrap: 'balance'}}
          >
            Бутик{' '}
            <span className="font-brand text-[34px] sm:text-[40px] mx-1">
              Narz
            </span>{' '}
            в самом центре Токио
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#524E49]">
            Наш главный магазин расположен на центральной улице Тюо-дори в сердце
            квартала Гинза (4-тёмэ) — в минуте ходьбы от знаменитой часовой башни
            Wako и в девяти минутах от Центрального вокзала Токио.
          </p>
        </div>

        {/* Storefront Photo + Location Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Real Street-Level Photo of Central Tokyo Location */}
          <div className="lg:col-span-7 flex flex-col bg-[#FFFFFF] border border-[#E6E2DC]">
            <div className="aspect-[16/10] w-full bg-[#EFECE6] overflow-hidden">
              <ResilientImage
                src={BRAND_ASSETS.tokyoStorefront}
                alt="Расположение бутика Narz в центре Токио — фасад из светлого травертина на улице Тюо-дори в Гинзе рядом с башней Wako"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E6E2DC]">
              <div>
                <p className="text-[14px] font-medium text-[#1A1918]">
                  Бутик Narz на улице Тюо-дори, Гинза 4-тёмэ (центральный Токио)
                </p>
                <p className="text-[13px] text-[#6B6661] mt-0.5">
                  На заднем плане справа — историческая башня Wako и главный
                  перекрёсток Гинзы.
                </p>
              </div>
              <span className="text-[12px] text-[#6B6661] whitespace-nowrap shrink-0 tabular-nums">
                4-6-12 Ginza, Chuo-ku
              </span>
            </div>
          </div>

          {/* Right: Interactive Central Tokyo Architectural Plan + Store Info */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FFFFFF] border border-[#E6E2DC] p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EFECE6] mb-5">
                <div>
                  <p className="text-[12px] text-[#6B6661] mb-0.5">
                    Схема центра Токио
                  </p>
                  <h3 className="text-[16px] font-medium text-[#1A1918]">
                    Где именно находится магазин
                  </h3>
                </div>
                <Compass className="w-4 h-4 text-[#6B6661]" strokeWidth={1.5} aria-hidden="true" />
              </div>

              {/* Minimalist Interactive SVG Map of Central Tokyo (Chiyoda / Ginza) */}
              <div className="relative w-full aspect-[16/11] bg-[#FAF9F7] border border-[#E6E2DC] mb-5 overflow-hidden">
                <svg
                  viewBox="0 0 100 72"
                  className="w-full h-full block"
                  aria-label="Интерактивная схема расположения магазина Narz в центре Токио"
                >
                  {/* Imperial Palace East Grounds (green-stone muted tint) */}
                  <polygon
                    points="0,0 22,0 22,28 8,34 0,34"
                    fill="#ECE9E2"
                    stroke="#DDD8CE"
                    strokeWidth="0.4"
                  />
                  <text x="4" y="15" fontSize="2.7" fill="#6B6661" fontWeight="500">
                    Императорский
                  </text>
                  <text x="4" y="18.5" fontSize="2.7" fill="#6B6661" fontWeight="500">
                    дворец (Кокё)
                  </text>

                  {/* City Block Grid Lines */}
                  <g stroke="#E5E0D7" strokeWidth="0.35">
                    <line x1="22" y1="0" x2="22" y2="72" />
                    <line x1="36" y1="0" x2="36" y2="72" />
                    <line x1="48" y1="0" x2="48" y2="72" />
                    <line x1="66" y1="0" x2="66" y2="72" />
                    <line x1="82" y1="0" x2="82" y2="72" />
                    <line x1="0" y1="22" x2="100" y2="22" />
                    <line x1="0" y1="36" x2="100" y2="36" />
                    <line x1="0" y1="58" x2="100" y2="58" />
                  </g>

                  {/* Major Central Tokyo Boulevards: Chuo-dori & Harumi-dori */}
                  <line
                    x1="54"
                    y1="0"
                    x2="58"
                    y2="72"
                    stroke="#CFC9BE"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="12"
                    y1="42"
                    x2="96"
                    y2="49"
                    stroke="#CFC9BE"
                    strokeWidth="1.5"
                  />

                  {/* Street Labels */}
                  <text x="60" y="12" fontSize="2.5" fill="#7D776F">
                    ул. Тюо-дори (Chuo-dori)
                  </text>
                  <text x="72" y="45" fontSize="2.5" fill="#7D776F">
                    пр. Харуми-дори
                  </text>

                  {/* Landmark Pins */}
                  {TOKYO_LANDMARKS.map((landmark) => {
                    const isSelected = landmark.id === selectedLandmarkId;
                    return (
                      <g
                        key={landmark.id}
                        transform={`translate(${landmark.x}, ${landmark.y})`}
                        onClick={() => setSelectedLandmarkId(landmark.id)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={landmark.name}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedLandmarkId(landmark.id);
                          }
                        }}
                      >
                        {landmark.isStore ? (
                          <>
                            <circle
                              r={isSelected ? 5.2 : 4.2}
                              fill="#1A1918"
                              fillOpacity="0.12"
                            />
                            <circle
                              r={2.4}
                              fill="#1A1918"
                              stroke="#FAF9F7"
                              strokeWidth="0.7"
                            />
                            <text
                              x="4"
                              y="1.2"
                              fontSize="3.4"
                              fill="#1A1918"
                              fontWeight="600"
                            >
                              Narz
                            </text>
                          </>
                        ) : (
                          <>
                            <circle
                              r={isSelected ? 2.1 : 1.5}
                              fill={isSelected ? '#1A1918' : '#FFFFFF'}
                              stroke="#1A1918"
                              strokeWidth="0.6"
                            />
                          </>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Landmark Selector Chips (Functional Tabs) */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {TOKYO_LANDMARKS.map((landmark) => {
                  const active = landmark.id === selectedLandmarkId;
                  return (
                    <button
                      key={landmark.id}
                      type="button"
                      onClick={() => setSelectedLandmarkId(landmark.id)}
                      className={`px-2.5 py-1.5 text-[12px] font-medium rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1A1918] text-[#FAF9F7] border-[#1A1918]'
                          : 'bg-[#FAF9F7] text-[#524E49] border-[#E6E2DC] hover:border-[#1A1918]'
                      }`}
                    >
                      {landmark.isStore ? 'Бутик Narz' : landmark.name.split(' (')[0]}
                    </button>
                  );
                })}
              </div>

              {/* Selected Landmark Details */}
              <div className="p-3.5 bg-[#FAF9F7] border border-[#E6E2DC] text-[13px] mb-6">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-medium text-[#1A1918]">
                    {selectedLandmark.name}
                  </span>
                  <span className="text-[12px] text-[#6B6661] shrink-0">
                    {selectedLandmark.walkTime}
                  </span>
                </div>
                <p className="text-[12px] text-[#6B6661] mb-1">
                  {selectedLandmark.japanese}
                </p>
                <p className="text-[12px] text-[#524E49]">{selectedLandmark.detail}</p>
              </div>
            </div>

            {/* Address, Hours & Appointment */}
            <div className="space-y-4 pt-4 border-t border-[#EFECE6]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                <div className="flex items-start gap-2">
                  <MapPin
                    className="w-4 h-4 text-[#6B6661] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#1A1918]">
                      4-6-12 Ginza, Chuo-ku
                    </p>
                    <p className="text-[#6B6661]">Tokyo 104-0061, Япония</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock
                    className="w-4 h-4 text-[#6B6661] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#1A1918]">Ежедневно</p>
                    <p className="text-[#6B6661] tabular-nums">11:00 — 20:00 JST</p>
                  </div>
                </div>
              </div>

              {appointmentRequested ? (
                <div className="p-3 bg-[#F2F0EC] border border-[#E6E2DC] flex items-center gap-2.5 text-[13px] text-[#1A1918]">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>
                    Заявка на индивидуальную примерку в Гинзе зарегистрирована. Ждём
                    вас в удобное время с 11:00 до 20:00.
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAppointmentRequested(true)}
                  className="w-full py-3 px-5 min-h-[42px] bg-[#FAF9F7] border border-[#1A1918] text-[#1A1918] text-[13px] font-medium rounded-sm hover:bg-[#1A1918] hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  Записаться на примерку в Гинзе
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
