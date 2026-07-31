# Checkout API

A small in-memory TypeScript API that returns an order quote for a shopping
cart. All monetary values are integer cents.

## Setup

Requirements: Node.js 24 and Corepack.

```sh
corepack pnpm install
corepack pnpm dev
```

The API listens on port `3000` by default. Set `PORT` to use another port.

## Checks

```sh
corepack pnpm typecheck
corepack pnpm lint
corepack pnpm format:check
corepack pnpm test
```

## API

Request a quote with `POST /checkout/quote`:

```sh
curl --request POST http://localhost:3000/checkout/quote \
  --header 'content-type: application/json' \
  --data '{
    "items": [
      { "name": "T-shirt", "priceInCents": 3000, "quantity": 2 }
    ]
  }'
```

Response:

```json
{
  "subtotalInCents": 6000,
  "discountInCents": 0,
  "shippingInCents": 0,
  "totalInCents": 6000
}
```

Empty carts, non-positive quantities, and negative prices are rejected.
