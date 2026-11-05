/**
 * One set of ordering facts for every surface that sells: the product-page
 * order box, /checkout/, /api/order/ (which re-prices every line from here and
 * never trusts the browser) and the order emails.
 *
 * Every figure is one the site already publishes. The unit price is
 * PRICING.unitPrice, the same number the Product Offer and the visible "From
 * £0.30 per sleeve" line read. The site publishes no lead time and no single
 * minimum order quantity (both are confirmed on the quote), so the online
 * order runs in packs of 100 up to 5,000 per line and the lead time is given
 * with the proof. Delivery is on national carriers to any UK address, with
 * carriage confirmed on the invoice (/delivery-information/), and prices are
 * excluding VAT. Payment is a PayPal invoice or a bank transfer invoice sent
 * after the digital proof is approved; no card is taken on the site and there
 * is no cash on delivery.
 */
import { PRICING, priceUnit } from './site';
import { PRODUCTS, productBySlug } from '~/data/products';

export const UNIT_PRICE: number = PRICING.unitPrice; // 0.30
export const CURRENCY = PRICING.currency; // GBP
export const PACK_QTY = 100;
export const MIN_QTY = PACK_QTY;
export const MAX_QTY = PACK_QTY * 50; // 5,000 per line online; more goes through a quote

export const money = (n: number) =>
  `£${Number(n).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const UNIT_PRICE_TEXT = money(UNIT_PRICE);

/** Every quantity the order box and checkout offer: 100, 200 … 5,000. */
export const QUANTITIES = Array.from({ length: MAX_QTY / PACK_QTY }, (_, i) => (i + 1) * PACK_QTY);

/** Snaps any number to a legal run: a multiple of 100 between 100 and 5,000, or 0 if unusable. */
export function normalizeQty(raw: unknown): number {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(MAX_QTY, Math.max(MIN_QTY, Math.round(n / PACK_QTY) * PACK_QTY));
}
export const lineTotal = (qty: number) => Math.round(qty * UNIT_PRICE * 100) / 100;

export type ShipCountry = { code: 'GB'; name: string };
export const SHIP_COUNTRIES: ShipCountry[] = [{ code: 'GB', name: 'United Kingdom' }];
export const DELIVERY_LINE =
  'Dispatched on national carriers to any UK address. Carriage is confirmed on your invoice with the lead time for your job.';

export type PaymentMethod = { id: 'paypal' | 'bank'; name: string; detail: string };
export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'paypal',
    name: 'PayPal invoice',
    detail:
      'We email a PayPal invoice once you approve your digital proof. Pay with your PayPal balance or by card through PayPal. Production is scheduled when it is paid.',
  },
  {
    id: 'bank',
    name: 'Bank transfer',
    detail:
      'We email an invoice with our bank details once you approve your digital proof. Production is scheduled when the transfer arrives.',
  },
];
export const PAYMENT_LINE =
  'Pay by PayPal invoice or bank transfer after you approve your digital proof. No payment is taken on the site.';

/** The catalogue the checkout and the order API share: slug → name and price unit. */
export type CatalogEntry = { name: string; unit: string };
export function catalog(): Record<string, CatalogEntry> {
  return Object.fromEntries(PRODUCTS.map((p) => [p.slug, { name: p.name, unit: priceUnit(p.category) }]));
}
export function catalogEntry(slug: string): CatalogEntry | undefined {
  const p = productBySlug(slug);
  return p ? { name: p.name, unit: priceUnit(p.category) } : undefined;
}
