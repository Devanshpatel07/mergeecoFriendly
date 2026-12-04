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

const DECOR_ROOT = '/images/website-ready-images/06_Other_Website_Images/Jasmonite_Home_Decor';

function decorPaths(stem: string) {
  return {
    mainImage: `${DECOR_ROOT}/product-1200x1200/${stem}.webp`,
    thumbnail: `${DECOR_ROOT}/thumbnails-600x600/${stem}-thumb.webp`,
    galleryImage: `${DECOR_ROOT}/gallery-1200x900/${stem}-gallery.webp`,
  };
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  // ============================================================================
  // CANDLES (Ordered per Rosette-Product-Catalog_(1).pdf pages 14-15)
  // ============================================================================
  {
    id: 'roshat-oval-tray-purple-rose-candle',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-oval-tray-purple-rose-candle.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-oval-tray-purple-rose-candle-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-oval-tray-purple-rose-candle-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-oval-tray-purple-rose-candle.png',
  },
  {
    id: 'roshat-infinity-you-and-me-candle',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-infinity-you-and-me-candle.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-infinity-you-and-me-candle-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-infinity-you-and-me-candle-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-infinity-you-and-me-candle.png',
  },
  {
    id: 'roshat-double-tray-floral-candles',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-double-tray-floral-candles.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-double-tray-floral-candles-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-double-tray-floral-candles-gallery.webp',
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-double-tray-floral-candles-pink-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-double-tray-floral-candles.png',
    variants: [
      {
        label: 'Cream & Ivory',
        mainImage:
          '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-double-tray-floral-candles.webp',
        thumbnail:
          '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-double-tray-floral-candles-thumb.webp',
        galleryImage:
          '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-double-tray-floral-candles-gallery.webp',
        transparentPng:
          '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-double-tray-floral-candles.png',
      },
      {
        label: 'Pink Floral',
        mainImage:
          '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-double-tray-floral-candles-pink.webp',
        thumbnail:
          '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-double-tray-floral-candles-pink-thumb.webp',
        galleryImage:
          '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-double-tray-floral-candles-pink-gallery.webp',
        transparentPng:
          '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-double-tray-floral-candles-pink.png',
      },
    ],
  },
  {
    id: 'roshat-new-year-2027-number-candles',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-new-year-2027-number-candles-terracotta.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-new-year-2027-number-candles-terracotta-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-new-year-2027-number-candles-terracotta-gallery.webp',
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-new-year-2027-number-candles-pink-floral-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-new-year-2027-number-candles-terracotta.png',
    variants: [
      {
        label: 'Terracotta',
        mainImage:
          '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-new-year-2027-number-candles-terracotta.webp',
        thumbnail:
          '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-new-year-2027-number-candles-terracotta-thumb.webp',
        galleryImage:
          '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-new-year-2027-number-candles-terracotta-gallery.webp',
        transparentPng:
          '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-new-year-2027-number-candles-terracotta.png',
      },
      {
        label: 'Pink Floral',
        mainImage:
          '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-new-year-2027-number-candles-pink-floral.webp',
        thumbnail:
          '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-new-year-2027-number-candles-pink-floral-thumb.webp',
        galleryImage:
          '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-new-year-2027-number-candles-pink-floral-gallery.webp',
        transparentPng:
          '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-new-year-2027-number-candles-pink-floral.png',
      },
    ],
  },
  {
    id: 'roshat-seashell-shaped-floral-candles',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-seashell-shaped-floral-candles.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-seashell-shaped-floral-candles-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-seashell-shaped-floral-candles-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-seashell-shaped-floral-candles.png',
  },
  {
    id: 'roshat-oval-tray-with-rose-candle-edge',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-oval-tray-with-rose-candle-edge.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-oval-tray-with-rose-candle-edge-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-oval-tray-with-rose-candle-edge-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-oval-tray-with-rose-candle-edge.png',
  },
  {
    id: 'roshat-rose-pillar-candle-blush-pink',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-rose-pillar-candle-blush-pink.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-rose-pillar-candle-blush-pink-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-rose-pillar-candle-blush-pink-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-rose-pillar-candle-blush-pink.png',
  },
  {
    id: 'roshat-scalloped-tray-peony-candle',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-scalloped-tray-peony-candle.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-scalloped-tray-peony-candle-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-scalloped-tray-peony-candle-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-scalloped-tray-peony-candle.png',
  },
  {
    id: 'roshat-flower-cluster-candles-pink-and-yellow',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-flower-cluster-candles-pink-and-yellow.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-flower-cluster-candles-pink-and-yellow-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-flower-cluster-candles-pink-and-yellow-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-flower-cluster-candles-pink-and-yellow.png',
  },
  {
    id: 'roshat-floral-candles-assorted',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-floral-candles-assorted-pastel.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-floral-candles-assorted-pastel-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-floral-candles-assorted-pastel-gallery.webp',
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-floral-candles-assorted-pink-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-floral-candles-assorted-pastel.png',
    variants: [
      {
        label: 'Pastel Assortment',
        mainImage:
          '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-floral-candles-assorted-pastel.webp',
        thumbnail:
          '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-floral-candles-assorted-pastel-thumb.webp',
        galleryImage:
          '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-floral-candles-assorted-pastel-gallery.webp',
        transparentPng:
          '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-floral-candles-assorted-pastel.png',
      },
      {
        label: 'Pink Assortment',
        mainImage:
          '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-floral-candles-assorted-pink.webp',
        thumbnail:
          '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-floral-candles-assorted-pink-thumb.webp',
        galleryImage:
          '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-floral-candles-assorted-pink-gallery.webp',
        transparentPng:
          '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-floral-candles-assorted-pink.png',
      },
    ],
  },
  {
    id: 'roshat-pillar-and-cross-candles',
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
    mainImage:
      '/images/website-ready-images/02_Candle_Products/product-1200x1200/roshat-pillar-and-cross-candles.webp',
    thumbnail:
      '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-pillar-and-cross-candles-thumb.webp',
    galleryImages: [
      '/images/website-ready-images/02_Candle_Products/gallery-1200x900/roshat-pillar-and-cross-candles-gallery.webp',
    ],
    transparentPng:
      '/images/website-ready-images/02_Candle_Products/transparent-png/roshat-pillar-and-cross-candles.png',
  },

  // ============================================================================
  // JASMONITE HOME DECOR (Ordered 01-11 per Rosette-Product-Catalog_(1).pdf pp. 2-13)
  // ============================================================================
  {
    id: 'roshat-starfish-trinket-tray',
    slug: 'starfish-trinket-tray',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Starfish',
    description: 'Starfish Jasmonite home decor, trinket tray and jewellery holder.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-starfish-trinket-tray').mainImage,
    thumbnail: decorPaths('roshat-starfish-trinket-tray').thumbnail,
    galleryImages: [decorPaths('roshat-starfish-trinket-tray').galleryImage],
    transparentPng: null,
    specs: {
      dimensions: '12.6 × 7.7 × 2.6 cm',
      weight: '125 g',
      colors: 'Baby pink, white, brown-white combination, white-green combination',
    },
  },
  {
    id: 'roshat-flower-shape-storage-box',
    slug: 'flower-shape-storage-box',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Flower Shape Storage Box',
    description: 'Flower shape storage box, Jasmonite art, home decor, trinket tray and jewellery holder.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-flower-shape-storage-box').mainImage,
    thumbnail: decorPaths('roshat-flower-shape-storage-box').thumbnail,
    galleryImages: [
      decorPaths('roshat-flower-shape-storage-box').galleryImage,
      decorPaths('roshat-flower-shape-storage-box-blush-open').galleryImage,
      decorPaths('roshat-flower-shape-storage-box-top-lid').galleryImage,
      decorPaths('roshat-flower-shape-storage-box-terracotta').galleryImage,
    ],
    transparentPng: null,
    variants: [
      {
        label: 'Cream Open View',
        ...decorPaths('roshat-flower-shape-storage-box'),
        transparentPng: null,
      },
      {
        label: 'Blush Side View',
        ...decorPaths('roshat-flower-shape-storage-box-blush-open'),
        transparentPng: null,
      },
      {
        label: 'Cream Top Lid',
        ...decorPaths('roshat-flower-shape-storage-box-top-lid'),
        transparentPng: null,
      },
      {
        label: 'Terracotta Combination',
        ...decorPaths('roshat-flower-shape-storage-box-terracotta'),
        transparentPng: null,
      },
    ],
    specs: {
      dimensions: '7.8 × 7.7 × 4.9 cm',
      weight: '113 g',
      colors: 'Baby pink, white, brown-white combination, white-green combination, dark green, red',
    },
  },
  {
    id: 'roshat-christmas-theme-decor',
    slug: 'christmas-theme-decor',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Christmas Theme',
    description: 'Christmas theme Jasmonite art and home decor.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-christmas-theme-decor').mainImage,
    thumbnail: decorPaths('roshat-christmas-theme-decor').thumbnail,
    galleryImages: [
      decorPaths('roshat-christmas-theme-decor').galleryImage,
      decorPaths('roshat-christmas-theme-decor-set-view').galleryImage,
    ],
    transparentPng: null,
    variants: [
      {
        label: 'Multicolour Set',
        ...decorPaths('roshat-christmas-theme-decor'),
        transparentPng: null,
      },
      {
        label: 'Full Holiday Assortment',
        ...decorPaths('roshat-christmas-theme-decor-set-view'),
        transparentPng: null,
      },
    ],
    specs: {
      dimensions: '5 cm each product',
      weight: '50.4 g each product',
      colors: 'Multicolour combination, white, baby pink combination',
    },
  },
  {
    id: 'roshat-oval-decoration-tray',
    slug: 'oval-decoration-tray',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Oval Decoration Tray',
    description: 'Oval shape decoration tray, Jasmonite art, home decor, trinket tray and jewellery holder.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-oval-decoration-tray').mainImage,
    thumbnail: decorPaths('roshat-oval-decoration-tray').thumbnail,
    galleryImages: [decorPaths('roshat-oval-decoration-tray').galleryImage],
    transparentPng: null,
    specs: {
      dimensions: '10 × 10.2 × 10 cm',
      weight: '219 g',
      colors: 'Baby pink, white, brown-white combination, white-green combination, dark green, red-white combination',
    },
  },
  {
    id: 'roshat-double-mouth-decoration-tray',
    slug: 'double-mouth-decoration-tray',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Double Mouth Decoration Tray',
    description: 'Double mouth decoration tray, Jasmonite art, home decor, trinket tray and jewellery holder.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-double-mouth-decoration-tray').mainImage,
    thumbnail: decorPaths('roshat-double-mouth-decoration-tray').thumbnail,
    galleryImages: [
      decorPaths('roshat-double-mouth-decoration-tray').galleryImage,
      decorPaths('roshat-double-mouth-decoration-tray-top').galleryImage,
      decorPaths('roshat-double-mouth-decoration-tray-side').galleryImage,
    ],
    transparentPng: null,
    variants: [
      {
        label: 'White-Green Front View',
        ...decorPaths('roshat-double-mouth-decoration-tray'),
        transparentPng: null,
      },
      {
        label: 'Top Overhead View',
        ...decorPaths('roshat-double-mouth-decoration-tray-top'),
        transparentPng: null,
      },
      {
        label: 'Side Profile View',
        ...decorPaths('roshat-double-mouth-decoration-tray-side'),
        transparentPng: null,
      },
    ],
    specs: {
      dimensions: '18.1 × 8.8 × 3.7 cm',
      weight: '200 g',
      colors: 'Baby pink, white, brown-white combination, white-green combination, dark green, red-white combination',
    },
  },
  {
    id: 'roshat-oval-bubble-decoration-tray',
    slug: 'oval-bubble-decoration-tray',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Oval Bubble Decoration Tray',
    description: 'Oval bubble decoration tray, Jasmonite art, home decor, trinket tray and jewellery holder.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-oval-bubble-decoration-tray').mainImage,
    thumbnail: decorPaths('roshat-oval-bubble-decoration-tray').thumbnail,
    galleryImages: [
      decorPaths('roshat-oval-bubble-decoration-tray').galleryImage,
      decorPaths('roshat-oval-bubble-decoration-tray-pink').galleryImage,
    ],
    transparentPng: null,
    variants: [
      {
        label: 'White-Green Combination',
        ...decorPaths('roshat-oval-bubble-decoration-tray'),
        transparentPng: null,
      },
      {
        label: 'Baby Pink',
        ...decorPaths('roshat-oval-bubble-decoration-tray-pink'),
        transparentPng: null,
      },
    ],
    specs: {
      dimensions: '20 × 15 × 3 cm',
      weight: '171 g',
      colors: 'Baby pink, white, brown-white combination, white-green combination, dark green, red-white combination',
    },
  },
  {
    id: 'roshat-round-bubble-decoration-tray',
    slug: 'round-bubble-decoration-tray',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Round Bubble Decoration Tray',
    description: 'Round bubble decoration tray, Jasmonite art, home decor, trinket tray and jewellery holder.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-round-bubble-decoration-tray').mainImage,
    thumbnail: decorPaths('roshat-round-bubble-decoration-tray').thumbnail,
    galleryImages: [
      decorPaths('roshat-round-bubble-decoration-tray').galleryImage,
      decorPaths('roshat-round-bubble-decoration-tray-green').galleryImage,
      decorPaths('roshat-round-bubble-decoration-tray-caramel').galleryImage,
      decorPaths('roshat-round-bubble-decoration-tray-pink').galleryImage,
      decorPaths('roshat-round-bubble-decoration-tray-teal').galleryImage,
    ],
    transparentPng: null,
    variants: [
      {
        label: 'Baby Pink Marble',
        ...decorPaths('roshat-round-bubble-decoration-tray'),
        transparentPng: null,
      },
      {
        label: 'White-Green Combination',
        ...decorPaths('roshat-round-bubble-decoration-tray-green'),
        transparentPng: null,
      },
      {
        label: 'Brown-White Combination',
        ...decorPaths('roshat-round-bubble-decoration-tray-caramel'),
        transparentPng: null,
      },
      {
        label: 'Rose Pink',
        ...decorPaths('roshat-round-bubble-decoration-tray-pink'),
        transparentPng: null,
      },
      {
        label: 'Dark Green & White',
        ...decorPaths('roshat-round-bubble-decoration-tray-teal'),
        transparentPng: null,
      },
    ],
    specs: {
      dimensions: '12 × 2 cm',
      weight: '113 g',
      colors: 'Baby pink, white, brown-white combination, white-green combination, dark green, red-white combination',
    },
  },
  {
    id: 'roshat-new-year-numbers-2027',
    slug: 'new-year-numbers-2027',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette New Year Numbers (2027)',
    description: 'New year numbers (2027) decoration, Jasmonite art and home decor.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-new-year-numbers-2027').mainImage,
    thumbnail: decorPaths('roshat-new-year-numbers-2027').thumbnail,
    galleryImages: [
      decorPaths('roshat-new-year-numbers-2027').galleryImage,
      decorPaths('roshat-new-year-numbers-2027-green').galleryImage,
      decorPaths('roshat-new-year-numbers-2027-mint').galleryImage,
      decorPaths('roshat-new-year-numbers-2027-cream').galleryImage,
    ],
    transparentPng: null,
    variants: [
      {
        label: 'Sky Blue Botanical',
        ...decorPaths('roshat-new-year-numbers-2027'),
        transparentPng: null,
      },
      {
        label: 'Green & Terracotta',
        ...decorPaths('roshat-new-year-numbers-2027-green'),
        transparentPng: null,
      },
      {
        label: 'White-Green Combination',
        ...decorPaths('roshat-new-year-numbers-2027-mint'),
        transparentPng: null,
      },
      {
        label: 'White & Pearl Cream',
        ...decorPaths('roshat-new-year-numbers-2027-cream'),
        transparentPng: null,
      },
    ],
    specs: {
      dimensions: '20 × 28 cm',
      weight: '415 g',
      colors: 'Baby pink, white, white-green combination, dark green, red-white combination',
    },
  },
  {
    id: 'roshat-lily-of-the-valley-carved-tray',
    slug: 'lily-of-the-valley-carved-tray',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Lily of the Valley Carved Tray',
    description:
      'Round lily of the valley carved tray, jewellery holder, decoration, Jasmonite art and home decor.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-lily-of-the-valley-carved-tray').mainImage,
    thumbnail: decorPaths('roshat-lily-of-the-valley-carved-tray').thumbnail,
    galleryImages: [
      decorPaths('roshat-lily-of-the-valley-carved-tray').galleryImage,
      decorPaths('roshat-lily-of-the-valley-carved-tray-green').galleryImage,
      decorPaths('roshat-lily-of-the-valley-carved-tray-cream').galleryImage,
    ],
    transparentPng: null,
    variants: [
      {
        label: 'Periwinkle Blue',
        ...decorPaths('roshat-lily-of-the-valley-carved-tray'),
        transparentPng: null,
      },
      {
        label: 'White-Green Combination',
        ...decorPaths('roshat-lily-of-the-valley-carved-tray-green'),
        transparentPng: null,
      },
      {
        label: 'Pearl Cream',
        ...decorPaths('roshat-lily-of-the-valley-carved-tray-cream'),
        transparentPng: null,
      },
    ],
    specs: {
      dimensions: '15.2 × 15.3 × 1.9 cm',
      weight: '146 g',
      colors: 'Baby pink, white, white-green combination, dark green, red-white combination',
    },
  },
  {
    id: 'roshat-wave-shape-tray',
    slug: 'wave-shape-tray',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Wave Shape Tray',
    description: 'Wave shape tray, jewellery holder, decoration, Jasmonite art and home decor.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-wave-shape-tray').mainImage,
    thumbnail: decorPaths('roshat-wave-shape-tray').thumbnail,
    galleryImages: [
      decorPaths('roshat-wave-shape-tray').galleryImage,
      decorPaths('roshat-wave-shape-tray-green').galleryImage,
      decorPaths('roshat-wave-shape-tray-cream').galleryImage,
    ],
    transparentPng: null,
    variants: [
      {
        label: 'Slate & White Marbled',
        ...decorPaths('roshat-wave-shape-tray'),
        transparentPng: null,
      },
      {
        label: 'White-Green Combination',
        ...decorPaths('roshat-wave-shape-tray-green'),
        transparentPng: null,
      },
      {
        label: 'White & Warm Sand',
        ...decorPaths('roshat-wave-shape-tray-cream'),
        transparentPng: null,
      },
    ],
    specs: {
      dimensions: '13.5 × 13.5 × 4 cm',
      weight: '210 g',
      colors: 'White-green combination, dark green, white',
    },
  },
  {
    id: 'roshat-yarn-knitting-socks',
    slug: 'yarn-knitting-socks',
    brand: 'rosette',
    brandLabel: 'Rosette',
    parentCategory: 'rosette',
    category: 'home-decor',
    name: 'Rosette Yarn Knitting Socks',
    description: 'Yarn knitting socks decoration, Jasmonite art and home decor.',
    price: null,
    priceLabel: 'Price coming soon',
    mainImage: decorPaths('roshat-yarn-knitting-socks').mainImage,
    thumbnail: decorPaths('roshat-yarn-knitting-socks').thumbnail,
    galleryImages: [decorPaths('roshat-yarn-knitting-socks').galleryImage],
    transparentPng: null,
    specs: {
      dimensions: '7.5 × 5.6 × 8.7 cm',
      weight: '142 g',
      colors: 'Baby pink, white, light green, red-white combination, brown',
    },
  },
];
