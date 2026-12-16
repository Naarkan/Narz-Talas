import {CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X} from 'lucide-react';
import {useEffect, useState, type FormEvent} from 'react';
import {formatPrice, type GarmentSize, type Product} from '../data/catalog';
import {FREE_SHIPPING_THRESHOLD, getShippingCost} from '../data/shipping';
import {ResilientImage} from './ResilientImage';

export interface CartItem {
  product: Product;
  size: GarmentSize;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: GarmentSize, delta: number) => void;
  onRemoveItem: (productId: string, size: GarmentSize) => void;
  onClearCart: () => void;
  onBrowseCollection: () => void;
}

const CUSTOMER_STORAGE_KEY = 'narz-checkout-customer';

// Contact details are kept for this browser tab so that they survive the trip to Stripe.
function loadCustomer(): {name: string; contact: string; address: string} {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(CUSTOMER_STORAGE_KEY) ?? '{}');
    return {
      name: String(saved?.name ?? ''),
      contact: String(saved?.contact ?? ''),
      address: String(saved?.address ?? ''),
    };
  } catch {
    return {name: '', contact: '', address: ''};
  }
}

function clearCheckoutParams() {
  const url = new URL(window.location.href);
  url.searchParams.delete('checkout');
  url.searchParams.delete('session_id');
  window.history.replaceState(null, '', url);
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseCollection,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'verifying' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState(() => loadCustomer().name);
  const [customerContact, setCustomerContact] = useState(() => loadCustomer().contact);
  const [shippingAddress, setShippingAddress] = useState(() => loadCustomer().address);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [orderNumber, setOrderNumber] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [formError, setFormError] = useState('');
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length > 0 && step === 'confirmed') {
      setStep('bag');
    }
  }, [items.length, step]);

  // Handle the return from Stripe Checkout.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const result = params.get('checkout');
    if (result === 'cancelled') {
      clearCheckoutParams();
      setStep('checkout');
      setFormError('Оплата отменена. Товары остались в корзине.');
      return;
    }
    if (result !== 'success') return;

    const verify = async () => {
      setStep('verifying');
      try {
        const sessionId = encodeURIComponent(params.get('session_id') ?? '');
        const response = await fetch(`/api/checkout?session_id=${sessionId}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        clearCheckoutParams();
        if (!data.paid) {
          setStep('checkout');
          setFormError('Платёж не завершён. Попробуйте ещё раз.');
          return;
        }
        setOrderNumber(data.orderNumber ?? '');
        setConfirmedTotal(data.total);
        onClearCart();
        setStep('confirmed');
      } catch {
        // The address is kept, so reloading the page checks the payment again.
        setStep('checkout');
        setFormError(
          'Не удалось проверить платёж. Не оплачивайте повторно, сначала обновите страницу.'
        );
      }
    };
    void verify();
    // Runs once: the result is only in the address when the page loads.
  }, []);

  // The browser may restore this page from memory when the customer presses Back on Stripe.
  useEffect(() => {
    const handlePageShow = () => setIsRedirecting(false);
    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shippingCost = getShippingCost(subtotal);
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const startCardPayment = async () => {
    setIsRedirecting(true);
    try {
      window.sessionStorage.setItem(
        CUSTOMER_STORAGE_KEY,
        JSON.stringify({
          name: customerName,
          contact: customerContact,
          address: shippingAddress,
        })
      );
    } catch {
      // Ignore storage errors
    }
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: customerName,
          contact: customerContact,
          address: shippingAddress,
          items: items.map((item) => ({
            productId: item.product.id,
            size: item.size,
            quantity: item.quantity,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.url) {
        setFormError(data.error ?? 'Оплата картой сейчас недоступна. Попробуйте позже.');
        setIsRedirecting(false);
        return;
      }
      window.location.assign(data.url);
    } catch {
      setFormError('Не удалось перейти к оплате. Проверьте подключение к интернету.');
      setIsRedirecting(false);
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (isRedirecting) return;
    if (!customerName.trim() || !customerContact.trim() || !shippingAddress.trim()) {
      setFormError('Пожалуйста, заполните имя, контактные данные и адрес доставки.');
      return;
    }
    setFormError('');
    if (paymentMethod === 'card') {
      void startCardPayment();
      return;
    }
    const generatedNumber = `NRZ-${Math.floor(1040 + Math.random() * 8900)}`;
    setOrderNumber(generatedNumber);
    setConfirmedTotal(total);
    onClearCart();
    setStep('confirmed');
  };

  const handleCloseAndReset = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1918]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Корзина покупок"
      onClick={handleCloseAndReset}
    >
      <aside
        className="w-full max-w-md h-full bg-[#FAF9F7] border-l border-[#E6E2DC] flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E6E2DC] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#1A1918]" strokeWidth={1.6} />
            <h2 className="text-[16px] font-medium text-[#1A1918]">
              {step === 'checkout' || step === 'verifying'
                ? 'Оформление заказа'
                : step === 'confirmed'
                  ? 'Заказ подтверждён'
                  : 'Корзина'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseAndReset}
            className="w-10 h-10 flex items-center justify-center text-[#5A5550] hover:text-[#1A1918] transition-colors cursor-pointer"
            aria-label="Закрыть корзину"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'verifying' ? (
            <p className="py-12 text-center text-[14px] text-[#6B6661]" role="status">
              Проверяем оплату…
            </p>
          ) : step === 'confirmed' ? (
            <div className="py-8 flex flex-col items-start">
              <CheckCircle2
                className="w-10 h-10 text-[#1A1918] mb-5"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <p className="text-[12px] text-[#6B6661] mb-1">
                Номер отправления · Токио, Гинза
              </p>
              <h3 className="font-display text-[30px] font-medium text-[#1A1918] mb-3">
                Заказ {orderNumber} принят
              </h3>
              <p className="text-[14px] leading-[1.65] text-[#524E49] mb-6">
                Благодарим, {customerName}. Ателье Narz уже готовит ваши изделия к
                упаковке в фирменный кофр. Подтверждение отправлено на{' '}
                <span className="font-medium text-[#1A1918]">{customerContact}</span>.
              </p>

              <div className="w-full p-4 bg-[#FFFFFF] border border-[#E6E2DC] space-y-2.5 text-[13px] mb-8">
                <div className="flex justify-between">
                  <span className="text-[#6B6661]">Адрес доставки</span>
                  <span className="font-medium text-[#1A1918] text-right max-w-[200px]">
                    {shippingAddress}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6661]">Оплата</span>
                  <span className="font-medium text-[#1A1918]">
                    {paymentMethod === 'card' ? 'Банковской картой' : 'При получении'}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-[#EFECE6] flex justify-between text-[14px]">
                  <span className="font-medium text-[#1A1918]">Итого</span>
                  <span className="font-semibold text-[#1A1918] tabular-nums">
                    {formatPrice(confirmedTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseAndReset}
                className="w-full py-3.5 px-6 bg-[#1A1918] text-[#FAF9F7] text-[14px] font-medium rounded-sm hover:bg-[#33302E] transition-colors cursor-pointer"
              >
                Вернуться на сайт
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-display text-[26px] text-[#1A1918] mb-2">
                Ваша корзина пуста
              </p>
              <p className="text-[14px] text-[#6B6661] max-w-[28ch] mb-6">
                Выберите изделия из нашей светлой токийской коллекции.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCollection();
                }}
                className="px-6 py-3 bg-[#1A1918] text-[#FAF9F7] text-[13px] font-medium rounded-sm hover:bg-[#33302E] transition-colors cursor-pointer"
              >
                Перейти к коллекции
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-5">
              <div className="p-4 bg-[#FFFFFF] border border-[#E6E2DC] text-[13px] flex justify-between items-center">
                <span className="text-[#6B6661]">
                  Товаров в заказе ({items.reduce((s, i) => s + i.quantity, 0)})
                </span>
                <span className="font-semibold text-[#1A1918] tabular-nums">
                  {formatPrice(total)}
                </span>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-[13px] font-medium text-[#1A1918] mb-1.5"
                >
                  Имя и фамилия
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Анна Соколова"
                  className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E6E2DC] text-[14px] text-[#1A1918] placeholder:text-[#9D978E] rounded-sm focus:border-[#1A1918] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-contact"
                  className="block text-[13px] font-medium text-[#1A1918] mb-1.5"
                >
                  Телефон или Email
                </label>
                <input
                  id="checkout-contact"
                  type="text"
                  value={customerContact}
                  onChange={(e) => setCustomerContact(e.target.value)}
                  placeholder="+7 (999) 123-45-67"
                  className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E6E2DC] text-[14px] text-[#1A1918] placeholder:text-[#9D978E] rounded-sm focus:border-[#1A1918] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-[13px] font-medium text-[#1A1918] mb-1.5"
                >
                  Город и адрес доставки (или самовывоз в Гинзе)
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Москва, ул. Большая Никитская, д. 14"
                  className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E6E2DC] text-[14px] text-[#1A1918] placeholder:text-[#9D978E] rounded-sm focus:border-[#1A1918] focus:outline-none resize-none"
                />
              </div>

              <div>
                <span className="block text-[13px] font-medium text-[#1A1918] mb-2">
                  Способ оплаты
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2.5 px-3 text-[13px] font-medium border rounded-sm transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#1A1918] text-[#FAF9F7] border-[#1A1918]'
                        : 'bg-[#FFFFFF] text-[#1A1918] border-[#E6E2DC]'
                    }`}
                  >
                    Картой онлайн
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`py-2.5 px-3 text-[13px] font-medium border rounded-sm transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#1A1918] text-[#FAF9F7] border-[#1A1918]'
                        : 'bg-[#FFFFFF] text-[#1A1918] border-[#E6E2DC]'
                    }`}
                  >
                    При получении
                  </button>
                </div>
                {paymentMethod === 'card' && (
                  <p className="mt-2 text-[12px] leading-[1.6] text-[#6B6661]">
                    Тестовый режим Stripe: деньги не списываются. Карта для проверки —
                    4242 4242 4242 4242, любой будущий срок и любой CVC.
                  </p>
                )}
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Free shipping bar */}
              <div className="p-3.5 bg-[#FFFFFF] border border-[#E6E2DC]">
                <div className="flex items-center justify-between text-[12px] text-[#524E49] mb-2">
                  {remainingForFreeShipping === 0 ? (
                    <span className="font-medium text-[#1A1918]">
                      Бесплатная курьерская доставка из Токио включена
                    </span>
                  ) : (
                    <span>
                      До бесплатной доставки:{' '}
                      <strong className="font-medium text-[#1A1918] tabular-nums">
                        {formatPrice(remainingForFreeShipping)}
                      </strong>
                    </span>
                  )}
                </div>
                <div className="w-full h-1 bg-[#EFECE6] overflow-hidden">
                  <div
                    className="h-full bg-[#1A1918] transition-all duration-200"
                    style={{width: `${freeShippingProgress}%`}}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#E6E2DC]">
                {items.map((item) => (
                  <li
                    key={`${item.product.id}-${item.size}`}
                    className="py-5 first:pt-1 flex gap-4"
                  >
                    <div className="w-20 h-24 bg-[#F2F0EC] shrink-0 overflow-hidden">
                      <ResilientImage
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[14px] font-medium text-[#1A1918] leading-snug">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.size)}
                            className="p-1 text-[#8C867E] hover:text-[#1A1918] transition-colors cursor-pointer"
                            aria-label={`Удалить ${item.product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[12px] text-[#6B6661] mt-1">
                          Размер: {item.size} · {item.product.colorName}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#E6E2DC] bg-[#FFFFFF]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.size, -1)
                            }
                            className="w-8 h-8 flex items-center justify-center text-[#1A1918] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
                            aria-label="Уменьшить количество"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-[13px] font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.size, 1)
                            }
                            className="w-8 h-8 flex items-center justify-center text-[#1A1918] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
                            aria-label="Увеличить количество"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-[14px] font-medium text-[#1A1918] tabular-nums">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && step !== 'verifying' && (
          <div className="p-6 border-t border-[#E6E2DC] bg-[#FFFFFF] space-y-4">
            <div className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-[#6B6661]">
                <span>Подытог</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6B6661]">
                <span>Доставка</span>
                <span className="tabular-nums">
                  {shippingCost === 0 ? 'Бесплатно' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#EFECE6] flex justify-between text-[15px] font-semibold text-[#1A1918]">
                <span>Итого</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>

            {step === 'checkout' && formError && (
              <p className="text-[13px] text-[#8A3B2E]" role="alert">
                {formError}
              </p>
            )}

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 px-6 min-h-[46px] bg-[#1A1918] text-[#FAF9F7] text-[14px] font-medium rounded-sm hover:bg-[#33302E] transition-colors cursor-pointer"
              >
                Оформить заказ
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3.5 min-h-[46px] border border-[#E6E2DC] text-[#1A1918] text-[14px] font-medium rounded-sm hover:bg-[#F2F0EC] transition-colors cursor-pointer"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={isRedirecting}
                  className="disabled:opacity-60 disabled:cursor-wait flex-1 py-3.5 px-6 min-h-[46px] bg-[#1A1918] text-[#FAF9F7] text-[14px] font-medium rounded-sm hover:bg-[#33302E] transition-colors cursor-pointer"
                >
                  {isRedirecting
                    ? 'Переходим к оплате…'
                    : paymentMethod === 'card'
                      ? 'Перейти к оплате'
                      : 'Подтвердить заказ'}
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
