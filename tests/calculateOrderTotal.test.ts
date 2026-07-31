import { describe, expect, it } from 'vitest';

import type { Cart } from '../src/models/Cart.js';
import { calculateOrderTotal } from '../src/services/calculateOrderTotal.js';

function createCart(
  priceInCents: number,
  { quantity = 1, couponCode }: { quantity?: number; couponCode?: string } = {},
): Cart {
  return {
    items: [{ name: 'T-shirt', priceInCents, quantity }],
    couponCode,
  };
}

describe('calculateOrderTotal', () => {
  it.each([
    {
      name: 'a cart without a coupon',
      cart: createCart(3000, { quantity: 2 }),
      expected: {
        subtotalInCents: 6000,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 6000,
      },
    },
    {
      name: 'a cart with an unknown coupon code',
      cart: createCart(3000, { quantity: 2, couponCode: 'NOTACOUPON' }),
      expected: {
        subtotalInCents: 6000,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 6000,
      },
    },
    {
      name: 'a cart with the SAVE10 coupon',
      cart: createCart(3000, { quantity: 2, couponCode: 'SAVE10' }),
      expected: {
        subtotalInCents: 6000,
        discountInCents: 600,
        shippingInCents: 0,
        totalInCents: 5400,
      },
    },
    {
      name: 'a coupon code in lowercase',
      cart: createCart(3000, { quantity: 2, couponCode: 'save10' }),
      expected: {
        subtotalInCents: 6000,
        discountInCents: 600,
        shippingInCents: 0,
        totalInCents: 5400,
      },
    },
    {
      name: 'a coupon code surrounded by whitespace',
      cart: createCart(3000, { quantity: 2, couponCode: '  Save10  ' }),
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
