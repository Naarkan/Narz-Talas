import type {Request, Response} from 'express';
import Stripe from 'stripe';
import {PRODUCTS} from '../src/data/catalog.ts';
import {getShippingCost} from '../src/data/shipping.ts';

const MAX_LINES = 50;
const MAX_QUANTITY = 20;

class CheckoutInputError extends Error {}

function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY is not configured on the server.');
  }
  // Sandbox only: refuse live keys so that no real money can be charged.
  if (!/^(sk|rk)_test_/.test(key)) {
    throw new Error('STRIPE_SECRET_KEY must be a test mode key.');
  }
  return new Stripe(key);
}

function readText(value: unknown, maxLength: number): string {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text || text.length > maxLength) {
    throw new CheckoutInputError('Проверьте имя, контактные данные и адрес доставки.');
  }
  return text;
}

function getOrigin(req: Request): string {
  const forwarded = req.headers['x-forwarded-proto'];
  const proto = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0] || 'http';
  return `${proto}://${req.headers.host}`;
}

async function createSession(req: Request, res: Response): Promise<void> {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const name = readText(body.name, 200);
  const contact = readText(body.contact, 200);
  const address = readText(body.address, 500);

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > MAX_LINES) {
    throw new CheckoutInputError('Корзина пуста или заполнена некорректно.');
  }

  const origin = getOrigin(req);
  let subtotal = 0;

  // Prices always come from the catalog, never from the browser.
  const lineItems = body.items.map((raw: unknown) => {
    const item = (raw ?? {}) as Record<string, unknown>;
    const product = PRODUCTS.find((p) => p.id === item.productId);
    const size = product?.sizes.find((s) => s === item.size);
    const quantity = Number(item.quantity);
    if (!product || !size || !Number.isInteger(quantity) || quantity < 1) {
      throw new CheckoutInputError('В корзине есть недоступный товар или размер.');
    }
    if (quantity > MAX_QUANTITY) {
      throw new CheckoutInputError(`Можно заказать не более ${MAX_QUANTITY} единиц одной модели.`);
    }
    subtotal += product.price * quantity;
    return {
      quantity,
      price_data: {
        currency: 'rub',
        unit_amount: product.price * 100,
        product_data: {
          name: product.name,
          description: `Размер: ${size} · ${product.colorName}`,
          // Stripe can only load images from a public https address.
          ...(origin.startsWith('https://') ? {images: [`${origin}${product.image}`]} : {}),
        },
      },
    };
  });

  const shipping = getShippingCost(subtotal);
  const orderNumber = `NRZ-${Date.now().toString(36).toUpperCase()}`;

  const session = await getStripe().checkout.sessions.create({
    mode: 'payment',
    locale: 'ru',
    line_items: lineItems,
    shipping_options: [
      {
        shipping_rate_data: {
          type: 'fixed_amount',
          display_name: 'Курьерская доставка',
          fixed_amount: {amount: shipping * 100, currency: 'rub'},
        },
      },
    ],
    ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? {customer_email: contact} : {}),
    client_reference_id: orderNumber,
    metadata: {orderNumber, name, contact, address},
    success_url: `${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/?checkout=cancelled`,
  });

  res.json({url: session.url});
}

async function getSessionStatus(req: Request, res: Response): Promise<void> {
  const sessionId = req.query.session_id;
  if (typeof sessionId !== 'string' || !/^cs_test_[A-Za-z0-9]+$/.test(sessionId)) {
    throw new CheckoutInputError('Некорректный номер платежа.');
  }
  const session = await getStripe().checkout.sessions.retrieve(sessionId);
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    paid: session.payment_status === 'paid',
    orderNumber: session.client_reference_id,
    total: (session.amount_total ?? 0) / 100,
  });
}

// POST creates a Stripe Checkout session, GET reports whether a session was paid.
export default async function handler(req: Request, res: Response): Promise<void> {
  try {
    if (req.method === 'POST') {
      await createSession(req, res);
    } else if (req.method === 'GET') {
      await getSessionStatus(req, res);
    } else {
      res.setHeader('Allow', 'GET, POST');
      res.status(405).json({error: 'Метод не поддерживается.'});
    }
  } catch (error) {
    if (error instanceof CheckoutInputError) {
      res.status(400).json({error: error.message});
      return;
    }
    console.error('Checkout API error:', error instanceof Error ? error.message : error);
    res.status(500).json({error: 'Оплата картой сейчас недоступна. Попробуйте позже.'});
  }
}
