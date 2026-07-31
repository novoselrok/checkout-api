import { roundMoney } from '../helpers/money.js';
import type { Cart } from '../models/Cart.js';
import type { OrderQuote } from '../models/OrderQuote.js';

const STANDARD_SHIPPING_IN_CENTS = 500;
const FREE_SHIPPING_THRESHOLD_IN_CENTS = 5000;
const PERCENTAGE_COUPON_CODE = 'SAVE10';
const PERCENTAGE_COUPON_RATE = 0.1;

function calculateSubtotal(items: Cart['items']): number {
  return items.reduce(
    (subtotal, item) => subtotal + item.priceInCents * item.quantity,
    0,
  );
}

function normalizeCouponCode(couponCode: string): string {
  return couponCode.trim().toUpperCase();
}

export function calculateOrderTotal({ items, couponCode }: Cart): OrderQuote {
  const subtotalInCents = calculateSubtotal(items);
  const discountInCents =
    couponCode !== undefined &&
    normalizeCouponCode(couponCode) === PERCENTAGE_COUPON_CODE
      ? roundMoney(subtotalInCents * PERCENTAGE_COUPON_RATE)
      : 0;
  const shippingInCents =
    subtotalInCents >= FREE_SHIPPING_THRESHOLD_IN_CENTS
      ? 0
      : STANDARD_SHIPPING_IN_CENTS;
  const totalInCents = subtotalInCents - discountInCents + shippingInCents;

  return {
    subtotalInCents,
    discountInCents,
    shippingInCents,
    totalInCents,
  };
}
