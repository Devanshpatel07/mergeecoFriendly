'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Instagram, ShieldCheck, Leaf, Heart } from 'lucide-react';
import { getInstagramProfileUrl } from '@/lib/instagram';

interface HeroProps {
  locale: string;
  dict: any;
  slides?: string[];
}

const DEFAULT_HERO_SLIDES = [
  '/images/website-ready-images/01_Hero_Images/roshat-hero-candles-collection.webp',
  '/images/website-ready-images/01_Hero_Images/roshat-hero-floral-gifting.webp',
  '/images/website-ready-images/01_Hero_Images/roshat-hero-festive-trays.webp',
  '/images/website-ready-images/01_Hero_Images/roshat-hero-manufacturing-unit.webp',
];

export function Hero({ locale, dict, slides }: HeroProps) {
  const slideImages = slides && slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || slideImages.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, slideImages.length]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null || slideImages.length <= 1) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      setActiveIndex((prev) => (prev + 1) % slideImages.length);
    } else {
      setActiveIndex((prev) => (prev - 1 + slideImages.length) % slideImages.length);
    }
  };

  return (
    <section
      className="relative overflow-hidden bg-cream py-12 md:py-20 lg:py-24 border-b border-forest/15 min-h-[540px] md:min-h-[600px] flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Merge Eco-Friendly Hero Showcase"
    >
      {/* Background Auto-Rotating Hero Image Slides (Left side open for heading overlay) */}
      <div className="absolute inset-0 z-0">
        {slideImages.map((src, idx) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={idx !== activeIndex}
          >
            <Image
              src={src}
              alt={`Merge Eco-Friendly & Rosette showcase slide ${idx + 1}`}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-right md:object-center"
            />
          </div>
        ))}
        {/* Subtle left-side scrim on mobile/tablet so text stays sharp */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/85 to-cream/15 lg:from-cream/80 lg:via-cream/40 lg:to-transparent pointer-events-none" />
      </div>

      {/* Existing Heading Text Layered on Left */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-warm/95 border border-forest/25 shadow-sm text-forest-dark text-xs sm:text-sm font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-earth animate-ping" />
            <span>{dict.hero.badge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black text-forest-dark tracking-tight leading-[1.12]">
            {dict.hero.headline}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-ink leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {dict.hero.subtext}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              href={`/${locale}/candles`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-cream bg-forest hover:bg-forest-dark shadow-kraft hover:shadow-kraft-lg hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <span>{dict.hero.shopBtn}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={getInstagramProfileUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-forest-dark bg-cream-warm/95 hover:bg-forest/10 border-2 border-forest/25 shadow-sm hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <Instagram className="w-5 h-5 text-earth" />
              <span>{dict.hero.instaBtn}</span>
            </a>
          </div>

          {/* Badges Bar */}
          <div className="pt-6 border-t border-forest/15 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream/90 border border-forest/15 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-forest shrink-0" />
              <span className="text-xs font-bold text-forest-dark leading-tight">{dict.hero.stats.cups}</span>
            </div>
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream/90 border border-forest/15 shadow-sm">
              <Leaf className="w-5 h-5 text-earth shrink-0" />
              <span className="text-xs font-bold text-forest-dark leading-tight">{dict.hero.stats.plasticFree}</span>
            </div>
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream/90 border border-forest/15 shadow-sm">
              <Heart className="w-5 h-5 text-earth shrink-0" />
              <span className="text-xs font-bold text-forest-dark leading-tight">{dict.hero.stats.local}</span>
            </div>
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream/90 border border-forest/15 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-forest shrink-0" />
              <span className="text-xs font-bold text-forest-dark leading-tight">{dict.hero.stats.community}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Dots */}
      {slideImages.length > 1 && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-cream/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-forest/20 shadow-sm"
          role="tablist"
          aria-label="Hero slide pagination"
        >
          {slideImages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                idx === activeIndex ? 'w-7 bg-forest' : 'w-2.5 bg-forest/30 hover:bg-forest/50'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
