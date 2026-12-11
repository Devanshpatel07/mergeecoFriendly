'use client';

import React from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
  productName: string;
  brandLabel: string;
  displayedImg: string;
  showCutout: boolean;
  hasCutout: boolean;
  galleryImages: string[];
  selectedGalleryImg: string | null;
  galleryViewLabel: string;
  cutoutViewLabel: string;
  onSelectStudio: () => void;
  onSelectCutout: () => void;
  onSelectGalleryImg: (img: string) => void;
}

export function ProductGallery({
  productName,
  brandLabel,
  displayedImg,
  showCutout,
  hasCutout,
  galleryImages,
  selectedGalleryImg,
  galleryViewLabel,
  cutoutViewLabel,
  onSelectStudio,
  onSelectCutout,
  onSelectGalleryImg,
}: ProductGalleryProps) {
  return (
    <div className="lg:col-span-6 space-y-4">
      <div className="relative aspect-square w-full rounded-3xl overflow-hidden border-2 border-forest/20 shadow-kraft-lg bg-cream-warm">
        <Image
          src={displayedImg}
          alt={`${productName} handmade by ${brandLabel}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 560px"
          className={showCutout ? 'object-contain p-8' : 'object-cover'}
        />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-cream/95 text-forest-dark border border-forest/20 shadow-sm">
          {brandLabel}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onSelectStudio}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-colors border ${
            !showCutout
              ? 'bg-forest text-cream border-forest'
              : 'bg-cream text-forest-dark border-forest/20 hover:bg-forest/10'
          }`}
        >
          {galleryViewLabel}
        </button>
        {hasCutout && (
          <button
            type="button"
            onClick={onSelectCutout}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors border ${
              showCutout
                ? 'bg-forest text-cream border-forest'
                : 'bg-cream text-forest-dark border-forest/20 hover:bg-forest/10'
            }`}
          >
            {cutoutViewLabel}
          </button>
        )}
      </div>

      {galleryImages.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
          {galleryImages.map((galImg, idx) => (
            <button
              key={galImg}
              type="button"
              onClick={() => onSelectGalleryImg(galImg)}
              className={`relative aspect-[4/3] rounded-2xl overflow-hidden border-2 bg-cream-warm shadow-sm transition-all ${
                selectedGalleryImg === galImg
                  ? 'border-forest ring-2 ring-forest/30'
                  : 'border-forest/15 hover:border-forest/40'
              }`}
            >
              <Image
                src={galImg}
                alt={`${productName} handmade by ${brandLabel} view ${idx + 1}`}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 45vw, 200px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
