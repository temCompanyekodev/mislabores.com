// src/store/use-cart.ts
import { create } from 'zustand';
import { CatalogItem, Business } from '@/lib/types';
import { cartConflictText } from "@/lib/cart-conflicts";
import { productPrice } from '@/lib/shop-products';

export type CurrencyCode = "XAF" | "EUR" | "USD";

export interface CartItem extends CatalogItem {
  quantity: number;
  restaurantName: string;
  restaurantWhatsapp: string;
  restaurantSlug: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CatalogItem, business: Pick<Business, "slug" | "name" | "whatsapp">) => boolean;
  removeItem: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  clearCart: () => void;
  getTotal: (currency: CurrencyCode) => number;
  getItemCount: () => number;
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  addItem: (item, business) => {
    item = { ...item, prices: { XAF: productPrice(item, "XAF"), EUR: productPrice(item, "EUR"), USD: productPrice(item, "USD") } };
    let currentItems = get().items;
    if (currentItems.length && currentItems[0].type !== item.type) {
      if (!window.confirm(cartConflictText().sector)) return false;
      currentItems = [];
    } else if (currentItems.length && currentItems[0].restaurantSlug !== business.slug) {
      window.alert(cartConflictText().business(currentItems[0].restaurantName));
      return false;
    }
    const existing = currentItems.find((i) => i.id === item.id);
    if (existing) {
      set({ items: currentItems.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i) });
    } else {
      set({ items: [...currentItems, { ...item, quantity: 1, restaurantName: business.name, restaurantWhatsapp: business.whatsapp, restaurantSlug: business.slug }] });
    }
    return true;
  },
  removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
  decreaseQuantity: (id) => {
    const items = get().items;
    const existing = items.find((i) => i.id === id);
    if (existing && existing.quantity > 1) {
      set({ items: items.map((i) => i.id === id ? { ...i, quantity: i.quantity - 1 } : i) });
    } else {
      get().removeItem(id);
    }
  },
  clearCart: () => set({ items: [] }),
  getTotal: (currency) => {
    return get().items.reduce((total, item) => {
      const unit = productPrice(item, currency);
      return total + unit * item.quantity;
    }, 0);
  },
  getItemCount: () => get().items.reduce((t, i) => t + i.quantity, 0),
}));