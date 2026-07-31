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
  const discount =
    couponCode === 'SAVE10' ? Math.round(subtotalInCents * 0.1) : 0;
  const shippingInCents = 0;
  const totalInCents = subtotalInCents - discount + shippingInCents;

  return {
    subtotalInCents,
    discountInCents: discount,
    shippingInCents,
    totalInCents,
  };
}
