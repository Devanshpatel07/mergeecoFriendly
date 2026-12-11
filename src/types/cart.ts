import type { Dictionary } from '@/lib/i18n';

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  image: string;
  category: string;
  quantity: number;
  unit: string;
  price: number | null;
  note?: string;
}

export interface AddToCartInput {
  id: string;
  slug: string;
  name: string;
  image: string;
  category: string;
  quantity?: number;
  unit?: string;
  price: number | null;
  note?: string;
}

export interface AddToCartLabels {
  addToCart: string;
  added: string;
  addedToast: string;
  comingSoon: string;
  qtyLabel: string;
  decreaseQty: string;
  increaseQty: string;
}

export function getAddToCartLabels(dict?: Dictionary): AddToCartLabels {
  return {
    addToCart: dict?.cart?.addToCart || 'Add to Cart',
    added: dict?.cart?.added || 'Added ✓',
    addedToast: dict?.cart?.addedToast || 'Added to cart',
    comingSoon: dict?.cart?.comingSoon || 'Coming Soon',
    qtyLabel: dict?.cart?.qtyLabel || 'Quantity',
    decreaseQty: dict?.cart?.decreaseQty || 'Decrease quantity',
    increaseQty: dict?.cart?.increaseQty || 'Increase quantity',
  };
}
