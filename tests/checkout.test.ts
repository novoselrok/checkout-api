import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { app } from '../src/app.js';

describe('POST /checkout/quote', () => {
  it('returns an order quote', async () => {
    const response = await request(app)
      .post('/checkout/quote')
      .send({
        items: [{ name: 'T-shirt', priceInCents: 3000, quantity: 2 }],
      })
      .expect(200);

    expect(response.body).toEqual({
      subtotalInCents: 6000,
      discountInCents: 0,
      shippingInCents: 0,
      totalInCents: 6000,
    });
  });

  it.each([
    ['an empty cart', { items: [] }],
    [
      'a non-positive quantity',
      { items: [{ name: 'T-shirt', priceInCents: 3000, quantity: 0 }] },
    ],
    [
      'a negative price',
      { items: [{ name: 'T-shirt', priceInCents: -1, quantity: 1 }] },
    ],
  ])('rejects %s', async (_name, cart) => {
    const response = await request(app)
      .post('/checkout/quote')
      .send(cart)
      .expect(400);

    expect(response.body).toEqual({ error: 'Invalid cart' });
  });
});
