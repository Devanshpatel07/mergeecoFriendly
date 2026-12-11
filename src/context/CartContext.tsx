'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
} from 'react';
import type { AddToCartInput, CartItem } from '@/types/cart';

export const MIN_CART_QTY = 1;
export const MAX_CART_QTY = 10000;
const STORAGE_KEY = 'merge_eco_cart_v1';

export function clampCartQuantity(value: number): number {
  if (!Number.isFinite(value)) return MIN_CART_QTY;
  return Math.max(MIN_CART_QTY, Math.min(MAX_CART_QTY, Math.floor(value)));
}

interface CartState {
  items: CartItem[];
  hydrated: boolean;
}

type CartAction =
  | { type: 'HYDRATE'; items: CartItem[] }
  | { type: 'ADD_ITEM'; item: CartItem }
  | { type: 'REMOVE_ITEM'; id: string }
  | { type: 'UPDATE_QUANTITY'; id: string; quantity: number }
  | { type: 'CLEAR_CART' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'HYDRATE':
      return { items: action.items, hydrated: true };
    case 'ADD_ITEM': {
      const existingIdx = state.items.findIndex((i) => i.id === action.item.id);
      if (existingIdx >= 0) {
        const nextItems = state.items.map((existing, idx) =>
          idx === existingIdx
            ? {
                ...existing,
                quantity: clampCartQuantity(existing.quantity + action.item.quantity),
                note: action.item.note ?? existing.note,
              }
            : existing
        );
        return { ...state, items: nextItems };
      }
      return {
        ...state,
        items: [
          ...state.items,
          { ...action.item, quantity: clampCartQuantity(action.item.quantity) },
        ],
      };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, quantity: clampCartQuantity(action.quantity) }
            : item
        ),
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  hydrated: boolean;
  isDrawerOpen: boolean;
  toastMessage: string | null;
  cartBounceKey: number;
  addItem: (input: AddToCartInput, toastLabel?: string) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  openDrawer: () => void;
  closeDrawer: () => void;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((entry): entry is CartItem => {
        if (!entry || typeof entry !== 'object') return false;
        const candidate = entry as Record<string, unknown>;
        return (
          typeof candidate.id === 'string' &&
          typeof candidate.slug === 'string' &&
          typeof candidate.name === 'string' &&
          typeof candidate.image === 'string' &&
          typeof candidate.category === 'string' &&
          typeof candidate.unit === 'string' &&
          typeof candidate.quantity === 'number' &&
          (typeof candidate.price === 'number' || candidate.price === null)
        );
      })
      .map((item) => ({
        ...item,
        quantity: clampCartQuantity(item.quantity),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], hydrated: false });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cartBounceKey, setCartBounceKey] = useState(0);

  useEffect(() => {
    const stored = parseStoredCart(window.localStorage.getItem(STORAGE_KEY));
    dispatch({ type: 'HYDRATE', items: stored });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ignore storage quota or private-mode write restrictions cleanly
    }
  }, [state.items, state.hydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addItem = useCallback((input: AddToCartInput, toastLabel = 'Added to cart') => {
    const item: CartItem = {
      id: input.id,
      slug: input.slug,
      name: input.name,
      image: input.image,
      category: input.category,
      quantity: clampCartQuantity(input.quantity ?? MIN_CART_QTY),
      unit: input.unit || 'unit',
      price: input.price,
      ...(input.note ? { note: input.note } : {}),
    };
    dispatch({ type: 'ADD_ITEM', item });
    setToastMessage(toastLabel);
    setCartBounceKey((k) => k + 1);
  }, []);

  const removeItem = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_ITEM', id });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', id, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const getTotalItems = useCallback(
    () => state.items.reduce((sum, item) => sum + item.quantity, 0),
    [state.items]
  );

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const dismissToast = useCallback(() => setToastMessage(null), []);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        hydrated: state.hydrated,
        isDrawerOpen,
        toastMessage,
        cartBounceKey,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getTotalItems,
        openDrawer,
        closeDrawer,
        dismissToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
