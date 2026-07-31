import { roundMoney } from '../helpers/money.js';
import type { Cart } from '../models/Cart.js';
import type { OrderQuote } from '../models/OrderQuote.js';

function calculateSubtotal(items: Cart['items']): number {
  return items.reduce(
    (subtotal, item) => subtotal + item.priceInCents * item.quantity,
    0,
  );
}

export function calculateOrderTotal({ items, couponCode }: Cart): OrderQuote {
  const subtotalInCents = calculateSubtotal(items);
  const normalizedCouponCode = couponCode?.trim().toUpperCase();
  const discountInCents =
    normalizedCouponCode === 'SAVE10' ? roundMoney(subtotalInCents * 0.1) : 0;
  const shippingInCents = subtotalInCents >= 5000 ? 0 : 500;
  const totalInCents = subtotalInCents - discountInCents + shippingInCents;

  return {
    subtotalInCents,
    discountInCents,
    shippingInCents,
    totalInCents,
  };
}
