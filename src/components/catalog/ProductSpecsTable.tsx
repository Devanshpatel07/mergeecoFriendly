import React from 'react';
import type { CatalogProductSpecs } from '@/data/products';

interface ProductSpecsTableProps {
  specs: CatalogProductSpecs;
  titleLabel: string;
  dimensionsLabel: string;
  weightLabel: string;
  colorsLabel: string;
}

export function ProductSpecsTable({
  specs,
  titleLabel,
  dimensionsLabel,
  weightLabel,
  colorsLabel,
}: ProductSpecsTableProps) {
  return (
    <div className="rounded-2xl border border-forest/15 overflow-hidden bg-cream-light shadow-sm">
      <div className="bg-forest px-4 py-2.5 text-cream text-xs font-bold tracking-wider uppercase">
        {titleLabel}
      </div>
      <dl className="divide-y divide-forest/10 text-sm">
        {specs.dimensions && (
          <div className="px-4 py-2.5 grid grid-cols-3 gap-2">
            <dt className="font-semibold text-forest-dark col-span-1">{dimensionsLabel}</dt>
            <dd className="text-ink col-span-2">{specs.dimensions}</dd>
          </div>
        )}
        {specs.weight && (
          <div className="px-4 py-2.5 grid grid-cols-3 gap-2">
            <dt className="font-semibold text-forest-dark col-span-1">{weightLabel}</dt>
            <dd className="text-ink col-span-2">{specs.weight}</dd>
          </div>
        )}
        {specs.colors && (
          <div className="px-4 py-2.5 grid grid-cols-3 gap-2">
            <dt className="font-semibold text-forest-dark col-span-1">{colorsLabel}</dt>
            <dd className="text-ink col-span-2">{specs.colors}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
