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
    {
      name: 'a cart with the SAVE10 coupon below the free shipping threshold',
      cart: createCart(4000, { couponCode: 'SAVE10' }),
      expected: {
        subtotalInCents: 4000,
        discountInCents: 400,
        shippingInCents: 500,
        totalInCents: 4100,
      },
    },
    {
      name: 'a cart whose discount drops it below the free shipping threshold',
      cart: createCart(5000, { couponCode: 'SAVE10' }),
      expected: {
        subtotalInCents: 5000,
        discountInCents: 500,
        shippingInCents: 0,
        totalInCents: 4500,
      },
    },
  ])('calculates a quote for $name', ({ cart, expected }) => {
    expect(calculateOrderTotal(cart)).toEqual(expected);
  });
});
