import React from 'react';
import Link from 'next/link';
import { ArrowRight, Instagram, ShieldCheck, Leaf, Heart } from 'lucide-react';
import { getInstagramProfileUrl } from '@/lib/instagram';
import type { Dictionary } from '@/lib/i18n';

interface HeroProps {
  locale: string;
  dict: Dictionary;
}

export function Hero({ locale, dict }: HeroProps) {
  return (
    <section
      className="relative overflow-hidden bg-cream py-14 md:py-20 lg:py-24 border-b border-forest/15"
      aria-label="Merge Eco-Friendly Hero Showcase"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl mx-auto space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-warm border border-forest/20 shadow-sm text-forest-dark text-xs sm:text-sm font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-earth" />
            <span>{dict.hero.badge}</span>
          </div>

          <h1 className="text-[32px] sm:text-5xl lg:text-[54px] font-serif font-black text-forest-dark tracking-tight leading-[1.14]">
            {dict.hero.headline}
          </h1>

          <p className="text-base sm:text-lg text-ink leading-relaxed max-w-2xl mx-auto">
            {dict.hero.subtext}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-1">
            <Link
              href={`/${locale}/products`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-cream bg-forest hover:bg-forest-dark shadow-kraft hover:shadow-kraft-lg hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <span>{dict.hero.shopBtn}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={getInstagramProfileUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border-2 border-forest/20 shadow-sm hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <Instagram className="w-5 h-5 text-earth" />
              <span>{dict.hero.instaBtn}</span>
            </a>
          </div>

          <div className="pt-6 border-t border-forest/15 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left max-w-3xl mx-auto">
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream-light border border-forest/15 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-forest shrink-0" />
              <span className="text-xs font-bold text-forest-dark leading-tight">
                {dict.hero.stats.cups}
              </span>
            </div>
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream-light border border-forest/15 shadow-sm">
              <Leaf className="w-5 h-5 text-earth shrink-0" />
              <span className="text-xs font-bold text-forest-dark leading-tight">
                {dict.hero.stats.plasticFree}
              </span>
            </div>
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream-light border border-forest/15 shadow-sm">
              <Heart className="w-5 h-5 text-earth shrink-0" />
              <span className="text-xs font-bold text-forest-dark leading-tight">
                {dict.hero.stats.local}
              </span>
            </div>
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream-light border border-forest/15 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-forest shrink-0" />
              <span className="text-xs font-bold text-forest-dark leading-tight">
                {dict.hero.stats.community}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
