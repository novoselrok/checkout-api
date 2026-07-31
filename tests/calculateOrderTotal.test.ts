import { describe, expect, it } from 'vitest';

import type { Cart } from '../src/models/Cart.js';
import { calculateOrderTotal } from '../src/services/calculateOrderTotal.js';

describe('calculateOrderTotal', () => {
  it.each([
    {
      name: 'a single item',
      cart: {
        items: [{ name: 'T-shirt', priceInCents: 3000, quantity: 1 }],
      } satisfies Cart,
      expected: {
        subtotalInCents: 3000,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 3000,
      },
    },
    {
      name: 'multiple items and quantities',
      cart: {
        items: [
          { name: 'T-shirt', priceInCents: 3000, quantity: 2 },
          { name: 'Socks', priceInCents: 750, quantity: 3 },
        ],
      } satisfies Cart,
      expected: {
        subtotalInCents: 8250,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 8250,
      },
    },
  ])('calculates a quote for $name', ({ cart, expected }) => {
    expect(calculateOrderTotal(cart)).toEqual(expected);
  });
});
