import fs from 'fs';
import path from 'path';
import {
  CATALOG_PRODUCTS,
  CatalogCategory,
  CatalogProduct,
} from '@/data/products';

const WEBSITE_IMAGES_ROOT = path.join(
  process.cwd(),
  'public',
  'images',
  'website-ready-images'
);

const FOLDER_CONFIG: {
  relDir: string;
  category: CatalogCategory;
  descriptionTemplate: string;
}[] = [
  {
    relDir: '02_Candle_Products',
    category: 'candle',
    descriptionTemplate:
      'Handcrafted decorative candle shaped for warm everyday lighting, festive tables, and gifting.',
  },
  {
    relDir: '03_Soap_Products',
    category: 'soap',
    descriptionTemplate:
      'Handcrafted small-batch bathing bar crafted in Bhopal for everyday cleansing.',
  },
  {
    relDir: path.join('06_Other_Website_Images', 'Jasmonite_Home_Decor'),
    category: 'decor',
    descriptionTemplate:
      'Handcrafted home decor tray and sculptural accent crafted for desks, shelves, and table styling.',
  },
  {
    relDir: '07_Glass_Products',
    category: 'glass',
    descriptionTemplate:
      'Handcrafted glass vessel and candle holder styled for clean table and room display.',
  },
];

function humanizeSlug(rawSlug: string): string {
  const clean = rawSlug.replace(/^roshat-/i, '').replace(/-(thumb|gallery)$/i, '');
  return clean
    .split('-')
    .filter(Boolean)
    .map((w) => {
      if (w.toLowerCase() === 'and') return 'and';
      if (w.toLowerCase() === 'with') return 'with';
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(' ');
}

function listFilesSafe(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((f) => /\.(webp|png|jpe?g)$/i.test(f))
    .sort();
}

/**
 * Merges static `/data/products.ts` entries with dynamic runtime filesystem scan
 * of `website-ready-images/` so dropping files into `03_Soap_Products`,
 * `07_Glass_Products`, `06_Other_Website_Images/Jasmonite_Home_Decor`, or
 * `02_Candle_Products` is reflected automatically.
 */
export function getAllCatalogProducts(): CatalogProduct[] {
  const merged: CatalogProduct[] = [...CATALOG_PRODUCTS];
  const knownFiles = new Set<string>();

  for (const item of CATALOG_PRODUCTS) {
    knownFiles.add(path.basename(item.mainImage).replace(/\.\w+$/, ''));
    item.galleryImages.forEach((gal) => {
      knownFiles.add(
        path.basename(gal).replace(/\.\w+$/, '').replace(/-(thumb|gallery)$/i, '')
      );
    });
    item.variants?.forEach((v) => {
      knownFiles.add(path.basename(v.mainImage).replace(/\.\w+$/, ''));
    });
  }

  for (const cfg of FOLDER_CONFIG) {
    const baseDir = path.join(WEBSITE_IMAGES_ROOT, cfg.relDir);
    if (!fs.existsSync(baseDir)) continue;

    const mainDir = path.join(baseDir, 'product-1200x1200');
    const thumbDir = path.join(baseDir, 'thumbnails-600x600');
    const galleryDir = path.join(baseDir, 'gallery-1200x900');
    const pngDir = path.join(baseDir, 'transparent-png');

    // Support both structured subfolders and direct image files dropped in e.g. 03_Soap_Products/
    const mainFiles = listFilesSafe(mainDir);
    const flatFiles = mainFiles.length === 0 ? listFilesSafe(baseDir) : [];
    const candidates = mainFiles.length > 0 ? mainFiles : flatFiles;

    for (const file of candidates) {
      const stem = file.replace(/\.\w+$/, '').replace(/-(thumb|gallery)$/i, '');
      if (knownFiles.has(stem)) continue;

      const webPrefix = `/images/website-ready-images/${cfg.relDir.replace(/\\/g, '/')}`;
      const mainPath =
        mainFiles.length > 0
          ? `${webPrefix}/product-1200x1200/${file}`
          : `${webPrefix}/${file}`;

      const thumbCandidate = listFilesSafe(thumbDir).find((f) =>
        f.startsWith(stem)
      );
      const galleryCandidate = listFilesSafe(galleryDir).find((f) =>
        f.startsWith(stem)
      );
      const pngCandidate = listFilesSafe(pngDir).find((f) =>
        f.startsWith(stem)
      );

      const cleanSlug = stem.replace(/^roshat-/i, '');
      if (merged.some((p) => p.slug === cleanSlug)) continue;

      merged.push({
        id: stem,
        slug: cleanSlug,
        category: cfg.category,
        name: humanizeSlug(stem),
        brand: 'Rosette',
        description: cfg.descriptionTemplate,
        price: null,
        priceLabel: 'Price coming soon',
        mainImage: mainPath,
        thumbnail: thumbCandidate
          ? `${webPrefix}/thumbnails-600x600/${thumbCandidate}`
          : mainPath,
        galleryImages: [
          galleryCandidate
            ? `${webPrefix}/gallery-1200x900/${galleryCandidate}`
            : mainPath,
        ],
        transparentPng: pngCandidate
          ? `${webPrefix}/transparent-png/${pngCandidate}`
          : null,
      });

      knownFiles.add(stem);
    }
  }

  return merged;
}

export function getCatalogProductsByCategory(
  category: CatalogCategory
): CatalogProduct[] {
  return getAllCatalogProducts().filter((p) => p.category === category);
}

export function getHeroSlidesFromDisk(): string[] {
  const heroDir = path.join(WEBSITE_IMAGES_ROOT, '01_Hero_Images');
  const files = listFilesSafe(heroDir);
  return files.map(
    (f) => `/images/website-ready-images/01_Hero_Images/${f}`
  );
}

export function getManufacturingImagesFromDisk(): {
  src: string;
  title: string;
}[] {
  const mfgDir = path.join(WEBSITE_IMAGES_ROOT, '04_Manufacturing_Unit');
  const files = listFilesSafe(mfgDir);
  return files.map((f) => ({
    src: `/images/website-ready-images/04_Manufacturing_Unit/${f}`,
    title: humanizeSlug(f.replace(/\.\w+$/, '')),
  }));
}
