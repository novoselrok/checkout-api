import { describe, expect, it } from 'vitest';

import type { Cart } from '../src/models/Cart.js';
import { calculateOrderTotal } from '../src/services/calculateOrderTotal.js';

describe('calculateOrderTotal', () => {
  it.each([
    {
      name: 'a subtotal below the free shipping threshold',
      cart: {
        items: [{ name: 'T-shirt', priceInCents: 4999, quantity: 1 }],
      } satisfies Cart,
      expected: {
        subtotalInCents: 4999,
        discountInCents: 0,
        shippingInCents: 500,
        totalInCents: 5499,
      },
    },
    {
      name: 'a subtotal exactly at the free shipping threshold',
      cart: {
        items: [{ name: 'T-shirt', priceInCents: 5000, quantity: 1 }],
      } satisfies Cart,
      expected: {
        subtotalInCents: 5000,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 5000,
      },
    },
    {
      name: 'a subtotal above the free shipping threshold',
      cart: {
        items: [{ name: 'T-shirt', priceInCents: 5001, quantity: 1 }],
      } satisfies Cart,
      expected: {
        subtotalInCents: 5001,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 5001,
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
