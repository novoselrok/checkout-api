import { describe, expect, it } from 'vitest';

import type { Cart } from '../src/models/Cart.js';
import { calculateOrderTotal } from '../src/services/calculateOrderTotal.js';

function createCart(priceInCents: number, couponCode?: string): Cart {
  return {
    items: [{ name: 'T-shirt', priceInCents, quantity: 1 }],
    couponCode,
  };
}

describe('calculateOrderTotal', () => {
  it.each([
    {
      name: 'a subtotal below the free shipping threshold',
      cart: createCart(4999),
      expected: {
        subtotalInCents: 4999,
        discountInCents: 0,
        shippingInCents: 500,
        totalInCents: 5499,
      },
    },
    {
      name: 'a subtotal exactly at the free shipping threshold',
      cart: createCart(5000),
      expected: {
        subtotalInCents: 5000,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 5000,
      },
    },
    {
      name: 'a subtotal above the free shipping threshold',
      cart: createCart(5001),
      expected: {
        subtotalInCents: 5001,
        discountInCents: 0,
        shippingInCents: 0,
        totalInCents: 5001,
      },
    },
    {
      name: 'a cart with the SAVE10 coupon',
      cart: createCart(3000, 'SAVE10'),
      expected: {
        subtotalInCents: 3000,
        discountInCents: 300,
        shippingInCents: 500,
        totalInCents: 3200,
      },
    },
    {
      name: 'a cart with the SAVE10 coupon and a discount that does not land on a whole cent',
      cart: createCart(999, 'SAVE10'),
      expected: {
        subtotalInCents: 999,
        discountInCents: 100,
        shippingInCents: 500,
        totalInCents: 1399,
      },
    },
    {
      name: 'a cart with the SAVE10 coupon discounted below the free shipping threshold',
      cart: createCart(5000, 'SAVE10'),
      expected: {
        subtotalInCents: 5000,
        discountInCents: 500,
        shippingInCents: 0,
        totalInCents: 4500,
      },
    },
    {
      name: 'a cart with the SAVE10 coupon in a different case and with surrounding whitespace',
      cart: createCart(3000, '  save10 '),
      expected: {
        subtotalInCents: 3000,
        discountInCents: 300,
        shippingInCents: 500,
        totalInCents: 3200,
      },
    },
    {
      name: 'a cart with an unknown coupon',
      cart: createCart(3000, 'NOPE'),
      expected: {
        subtotalInCents: 3000,
        discountInCents: 0,
        shippingInCents: 500,
        totalInCents: 3500,
      },
    },
  ])('calculates a quote for $name', ({ cart, expected }) => {
    expect(calculateOrderTotal(cart)).toEqual(expected);
  });
});
