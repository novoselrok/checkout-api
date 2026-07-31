import type { Cart } from '../models/Cart.js';
import type { OrderQuote } from '../models/OrderQuote.js';

function calculateSubtotal(items: Cart['items']): number {
  return items.reduce(
    (subtotal, item) => subtotal + item.priceInCents * item.quantity,
    0,
  );
}

export function calculateOrderTotal({ items }: Cart): OrderQuote {
  const subtotalInCents = calculateSubtotal(items);
  const discountInCents = 0;
  const shippingInCents = 0;
  const totalInCents = subtotalInCents;

  return {
    subtotalInCents,
    discountInCents,
    shippingInCents,
    totalInCents,
  };
}
