import { Router } from 'express';

import type { Cart, CartItem } from '../models/Cart.js';
import { calculateOrderTotal } from '../services/calculateOrderTotal.js';

export const checkoutRouter = Router();

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.name === 'string' &&
    Number.isInteger(item.priceInCents) &&
    (item.priceInCents as number) >= 0 &&
    Number.isInteger(item.quantity) &&
    (item.quantity as number) > 0
  );
}

function isCart(value: unknown): value is Cart {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const cart = value as Record<string, unknown>;

  return (
    Array.isArray(cart.items) &&
    cart.items.length > 0 &&
    cart.items.every(isCartItem) &&
    (cart.couponCode === undefined || typeof cart.couponCode === 'string')
  );
}

checkoutRouter.post('/quote', (request, response) => {
  if (!isCart(request.body)) {
    response.status(400).json({ error: 'Invalid cart' });
    return;
  }

  response.json(calculateOrderTotal(request.body));
});
