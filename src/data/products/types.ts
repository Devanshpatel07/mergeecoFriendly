export type CatalogBrand = 'rosette' | 'merge';
export type CatalogParentCategory = 'rosette';
export type CatalogCategory = 'candles' | 'home-decor' | 'soaps' | 'paper-cups';

export interface CatalogProductVariant {
  label: string;
  mainImage: string;
  thumbnail: string;
  galleryImage: string;
  transparentPng: string | null;
}

export interface CatalogProductSpecs {
  dimensions?: string;
  weight?: string;
  colors?: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  brand: CatalogBrand;
  brandLabel: string;
  parentCategory?: CatalogParentCategory;
  category: CatalogCategory;
  name: string;
  description: string;
  /** Set a numeric price (e.g. 299) to display ₹299 instead of priceLabel automatically. */
  price: number | null;
  priceLabel: string;
  mainImage: string;
  thumbnail: string;
  galleryImages: string[];
  transparentPng: string | null;
  variants?: CatalogProductVariant[];
  specs?: CatalogProductSpecs;
}

export interface PaperCupProduct {
  slug: string;
  category: 'paper-cups';
  brand: 'merge';
  brandLabel: string;
  photoComingSoon: boolean;
  name: {
    en: string;
    hi: string;
  };
  shortDescription: {
    en: string;
    hi: string;
  };
  description: {
    en: string;
    hi: string;
  };
  images: string[];
  specs: Record<string, string>;
  sizes: string[];
  packSizes: string[];
  moq: string;
  price: string;
  inStock: boolean;
  featured: boolean;
  comingSoon: boolean;
  badges: string[];
}

export interface FAQItem {
  id: string;
  category: string;
  question: {
    en: string;
    hi: string;
  };
  answer: {
    en: string;
    hi: string;
  };
}
