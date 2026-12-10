import { CatalogProduct } from './types';

const CANDLE_ROOT = '/assets/images/candles';

function candlePaths(stem: string) {
  return {
    mainImage: `${CANDLE_ROOT}/product/${stem}.webp`,
    thumbnail: `${CANDLE_ROOT}/thumb/${stem}-thumb.webp`,
    galleryImage: `${CANDLE_ROOT}/gallery/${stem}-gallery.webp`,
    transparentPng: `${CANDLE_ROOT}/cutout/${stem}.webp`,
  };
}

// Ordered per Rosette Product Catalog (pages 14-15)
export const CANDLE_PRODUCTS: CatalogProduct[] = [
  {
    id: 'rosette-oval-tray-purple-rose-candle',
    slug: 'oval-tray-purple-rose-candle',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Oval Tray Candle with Purple Roses',
    description:
      'Boat-shaped purple floral-bordered tray poured with cream wax, two honeycomb-textured flower candles, and dried botanical petals for coffee tables and festive decor.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const p = candlePaths('rosette-oval-tray-purple-rose-candle');
      return {
        mainImage: p.mainImage,
        thumbnail: p.thumbnail,
        galleryImages: [p.galleryImage],
        transparentPng: p.transparentPng,
      };
    })(),
  },
  {
    id: 'rosette-infinity-you-and-me-candle',
    slug: 'infinity-you-and-me-candle',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Infinity Candle',
    description:
      'Sculpted figure-eight infinity tray candle featuring interlocking silhouette profiles on each loop with dual wicks, tailored for anniversaries and keepsake gifting.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const p = candlePaths('rosette-infinity-you-and-me-candle');
      return {
        mainImage: p.mainImage,
        thumbnail: p.thumbnail,
        galleryImages: [p.galleryImage],
        transparentPng: p.transparentPng,
      };
    })(),
  },
  {
    id: 'rosette-double-tray-floral-candles',
    slug: 'double-tray-floral-candles',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Double Tray Floral Candles',
    description:
      'Elongated twin-compartment oval tray featuring a sculpted open flower candle in the round bowl and twin rose blooms alongside it. Crafted for tabletop centerpieces and festive decor.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const cream = candlePaths('rosette-double-tray-floral-candles');
      const pink = candlePaths('rosette-double-tray-floral-candles-pink');
      return {
        mainImage: cream.mainImage,
        thumbnail: cream.thumbnail,
        galleryImages: [cream.galleryImage, pink.galleryImage],
        transparentPng: cream.transparentPng,
        variants: [
          { label: 'Cream & Ivory', ...cream },
          { label: 'Pink Floral', ...pink },
        ],
      };
    })(),
  },
  {
    id: 'rosette-new-year-2027-number-candles',
    slug: 'new-year-2027-number-candles',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: '2027 Number Candles',
    description:
      'Set of four sculpted numeral candles reading "2027" adorned with embossed botanical relief patterns, suited for New Year table arrangements and celebratory events.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const terracotta = candlePaths('rosette-new-year-2027-number-candles-terracotta');
      const pink = candlePaths('rosette-new-year-2027-number-candles-pink-floral');
      return {
        mainImage: terracotta.mainImage,
        thumbnail: terracotta.thumbnail,
        galleryImages: [terracotta.galleryImage, pink.galleryImage],
        transparentPng: terracotta.transparentPng,
        variants: [
          { label: 'Terracotta', ...terracotta },
          { label: 'Pink Floral', ...pink },
        ],
      };
    })(),
  },
  {
    id: 'rosette-seashell-shaped-floral-candles',
    slug: 'seashell-shaped-floral-candles',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Seashell Floral Candles',
    description:
      'Twin pink conch-shell containers filled with warm peach wax and topped with delicate cream floral candle blooms, designed for home shelves and gift hampers.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const p = candlePaths('rosette-seashell-shaped-floral-candles');
      return {
        mainImage: p.mainImage,
        thumbnail: p.thumbnail,
        galleryImages: [p.galleryImage],
        transparentPng: p.transparentPng,
      };
    })(),
  },
  {
    id: 'rosette-oval-tray-with-rose-candle-edge',
    slug: 'oval-tray-with-rose-candle-edge',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Oval Tray with Rose Candle Edge',
    description:
      'Streamlined oval tray combining a deep pink sculpted rose border on one end with a clean cream interior, ideal for vanity displays and minimal interior styling.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const p = candlePaths('rosette-oval-tray-with-rose-candle-edge');
      return {
        mainImage: p.mainImage,
        thumbnail: p.thumbnail,
        galleryImages: [p.galleryImage],
        transparentPng: p.transparentPng,
      };
    })(),
  },
  {
    id: 'rosette-rose-pillar-candle-blush-pink',
    slug: 'rose-pillar-candle-blush-pink',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Rose Pillar Candle - Blush Pink',
    description:
      'Rounded blush-pink pillar candle sculpted with layered unfolding rose petals around the exterior walls, crafted as a standalone decor piece for bedrooms and side tables.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const p = candlePaths('rosette-rose-pillar-candle-blush-pink');
      return {
        mainImage: p.mainImage,
        thumbnail: p.thumbnail,
        galleryImages: [p.galleryImage],
        transparentPng: p.transparentPng,
      };
    })(),
  },
  {
    id: 'rosette-scalloped-tray-peony-candle',
    slug: 'scalloped-tray-peony-candle',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Scalloped Tray Peony Candle',
    description:
      'Circular marbled pastel scalloped tray cradling a ruffled pink-and-cream peony blossom candle at its center, suited for celebratory gifting and vanity styling.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const p = candlePaths('rosette-scalloped-tray-peony-candle');
      return {
        mainImage: p.mainImage,
        thumbnail: p.thumbnail,
        galleryImages: [p.galleryImage],
        transparentPng: p.transparentPng,
      };
    })(),
  },
  {
    id: 'rosette-flower-cluster-candles-pink-and-yellow',
    slug: 'flower-cluster-candles-pink-and-yellow',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Flower Cluster Candles - Pink and Yellow',
    description:
      'Pair of sculpted four-blossom flower cluster candles in soft pink and warm golden-yellow shades with top cotton wicks, designed for dining tables and mantels.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const p = candlePaths('rosette-flower-cluster-candles-pink-and-yellow');
      return {
        mainImage: p.mainImage,
        thumbnail: p.thumbnail,
        galleryImages: [p.galleryImage],
        transparentPng: p.transparentPng,
      };
    })(),
  },
  {
    id: 'rosette-floral-candles-assorted',
    slug: 'floral-candles-assorted',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Floral Candles - Assorted',
    description:
      'Multi-piece platter of small sculpted rose, peony, heart, daisy, and round tealight-sized floral candles curated for floating bowls, prayer spaces, and festive gifting.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const pastel = candlePaths('rosette-floral-candles-assorted-pastel');
      const pink = candlePaths('rosette-floral-candles-assorted-pink');
      return {
        mainImage: pastel.mainImage,
        thumbnail: pastel.thumbnail,
        galleryImages: [pastel.galleryImage, pink.galleryImage],
        transparentPng: pastel.transparentPng,
        variants: [
          { label: 'Pastel Assortment', ...pastel },
          { label: 'Pink Assortment', ...pink },
        ],
      };
    })(),
  },
  {
    id: 'rosette-pillar-and-cross-candles',
    slug: 'pillar-and-cross-candles',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'candles',
    name: 'Pillar and Cross Candles',
    description:
      'Matched duo containing a geometric hexagonal blush pillar candle and an ivory cross candle with raised script lettering, suited for prayer altars and serene gifting.',
    price: null,
    priceLabel: 'Price coming soon',
    ...(() => {
      const p = candlePaths('rosette-pillar-and-cross-candles');
      return {
        mainImage: p.mainImage,
        thumbnail: p.thumbnail,
        galleryImages: [p.galleryImage],
        transparentPng: p.transparentPng,
      };
    })(),
  },
];
