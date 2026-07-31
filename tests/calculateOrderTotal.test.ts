import { describe, expect, it } from 'vitest';

import type { Cart } from '../src/models/Cart.js';
import { calculateOrderTotal } from '../src/services/calculateOrderTotal.js';

describe('calculateOrderTotal', () => {
  it.each([
    {
      name: 'a cart without a coupon',
      cart: {
        items: [{ name: 'T-shirt', priceInCents: 3000, quantity: 2 }],
      } satisfies Cart,
      expected: {
        subtotalInCents: 6000,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 6000,
      },
    },
    {
      name: 'a cart with an unknown coupon code',
      cart: {
        items: [{ name: 'T-shirt', priceInCents: 3000, quantity: 2 }],
        couponCode: 'NOTACOUPON',
      } satisfies Cart,
      expected: {
        subtotalInCents: 6000,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 6000,
      },
    },
    {
      name: 'a cart with the SAVE10 coupon',
      cart: {
        items: [{ name: 'T-shirt', priceInCents: 3000, quantity: 2 }],
        couponCode: 'SAVE10',
      } satisfies Cart,
      expected: {
        subtotalInCents: 6000,
        discountInCents: 600,
        shippingInCents: 0,
        totalInCents: 5400,
      },
    },
  ])('calculates a quote for $name', ({ cart, expected }) => {
    expect(calculateOrderTotal(cart)).toEqual(expected);
  });
});
