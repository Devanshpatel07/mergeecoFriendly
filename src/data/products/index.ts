export * from './types';
export { PAPER_CUP_PRODUCTS } from './paper-cups';
export { CANDLE_PRODUCTS } from './candles';
export { HOME_DECOR_PRODUCTS } from './home-decor';

import { CANDLE_PRODUCTS } from './candles';
import { HOME_DECOR_PRODUCTS } from './home-decor';
import { CatalogProduct } from './types';

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  ...CANDLE_PRODUCTS,
  ...HOME_DECOR_PRODUCTS,
];
