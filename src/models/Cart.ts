export interface CartItem {
  name: string;
  priceInCents: number;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  couponCode?: string;
}
