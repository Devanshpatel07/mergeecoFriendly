import fs from 'fs';
import path from 'path';
import {
  CATALOG_PRODUCTS,
  CatalogCategory,
  CatalogProduct,
} from '@/data/products';

const ASSETS_IMAGES_ROOT = path.join(process.cwd(), 'public', 'assets', 'images');

const FOLDER_CONFIG: {
  dirName: string;
  category: CatalogCategory;
  descriptionTemplate: string;
}[] = [
  {
    dirName: 'candles',
    category: 'candles',
    descriptionTemplate:
      'Handcrafted decorative candle shaped for warm everyday lighting, festive tables, and gifting.',
  },
  {
    dirName: 'soaps',
    category: 'soaps',
    descriptionTemplate:
      'Handcrafted small-batch bathing bar crafted in Bhopal for everyday cleansing.',
  },
  {
    dirName: 'home-decor',
    category: 'home-decor',
    descriptionTemplate:
      'Handcrafted home decor tray and sculptural accent crafted for desks, shelves, and table styling.',
  },
];

function stripBrandPrefix(stem: string): string {
  return stem.replace(/^(?:roshat|rosette)-/i, '');
}

function humanizeStem(stem: string): string {
  const clean = stripBrandPrefix(stem).replace(/-(thumb|gallery)$/i, '');
  return clean
    .split('-')
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (lower === 'and' || lower === 'with') return lower;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function listImagesSafe(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((f) => /\.(webp|png|jpe?g)$/i.test(f))
    .sort();
}

/**
 * Merges typed product data with runtime disk scans of `/public/assets/images/{candles,soaps,home-decor}`
 * so newly dropped product images automatically appear in catalog pages without manual data edits.
 */
export function getAllCatalogProducts(): CatalogProduct[] {
  const merged: CatalogProduct[] = [...CATALOG_PRODUCTS];
  const knownStems = new Set<string>();

  for (const item of CATALOG_PRODUCTS) {
    knownStems.add(path.basename(item.mainImage).replace(/\.\w+$/, ''));
    item.galleryImages.forEach((gal) => {
      knownStems.add(path.basename(gal).replace(/\.\w+$/, '').replace(/-(thumb|gallery)$/i, ''));
    });
    item.variants?.forEach((v) => {
      knownStems.add(path.basename(v.mainImage).replace(/\.\w+$/, ''));
    });
  }

  for (const cfg of FOLDER_CONFIG) {
    const baseDir = path.join(ASSETS_IMAGES_ROOT, cfg.dirName);
    if (!fs.existsSync(baseDir)) continue;

    const mainDir = path.join(baseDir, 'product');
    const thumbDir = path.join(baseDir, 'thumb');
    const galleryDir = path.join(baseDir, 'gallery');
    const cutoutDir = path.join(baseDir, 'cutout');

    const mainFiles = listImagesSafe(mainDir);
    const flatFiles = mainFiles.length === 0 ? listImagesSafe(baseDir) : [];
    const candidates = mainFiles.length > 0 ? mainFiles : flatFiles;

    for (const file of candidates) {
      const stem = file.replace(/\.\w+$/, '').replace(/-(thumb|gallery)$/i, '');
      if (knownStems.has(stem)) continue;

      const webPrefix = `/assets/images/${cfg.dirName}`;
      const mainPath =
        mainFiles.length > 0 ? `${webPrefix}/product/${file}` : `${webPrefix}/${file}`;

      const thumbCandidate = listImagesSafe(thumbDir).find((f) => f.startsWith(stem));
      const galleryCandidate = listImagesSafe(galleryDir).find((f) => f.startsWith(stem));
      const cutoutCandidate = listImagesSafe(cutoutDir).find((f) => f.startsWith(stem));

      const cleanSlug = stripBrandPrefix(stem);
      if (merged.some((p) => p.slug === cleanSlug)) continue;

      merged.push({
        id: stem,
        slug: cleanSlug,
        brand: 'rosette',
        brandLabel: 'Rosette',
        parentCategory: 'rosette',
        category: cfg.category,
        name: humanizeStem(stem),
        description: cfg.descriptionTemplate,
        price: null,
        priceLabel: 'Price coming soon',
        mainImage: mainPath,
        thumbnail: thumbCandidate ? `${webPrefix}/thumb/${thumbCandidate}` : mainPath,
        galleryImages: [galleryCandidate ? `${webPrefix}/gallery/${galleryCandidate}` : mainPath],
        transparentPng: cutoutCandidate ? `${webPrefix}/cutout/${cutoutCandidate}` : null,
      });

      knownStems.add(stem);
    }
  }

  return merged;
}

export function getCatalogProductsByCategory(category: CatalogCategory): CatalogProduct[] {
  return getAllCatalogProducts().filter((p) => p.category === category);
}
