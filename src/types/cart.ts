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
