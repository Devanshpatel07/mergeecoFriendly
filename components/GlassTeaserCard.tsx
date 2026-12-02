import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface GlassTeaserCardProps {
  locale: string;
  dict: any;
  compact?: boolean;
}

export function GlassTeaserCard({ locale, dict, compact = false }: GlassTeaserCardProps) {
  return (
    <Link
      href={`/${locale}/glass`}
      className={`group block rounded-3xl bg-forest text-white border-t-4 border-gold-light shadow-kraft-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light ${
        compact ? 'p-6 sm:p-7' : 'p-8 sm:p-10'
      }`}
    >
      {/* Subtle Golden Glow Accent */}
      <div className="h-1 w-16 rounded-full bg-gold-light mb-4" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-gold-light text-forest-deep text-[11px] font-extrabold uppercase tracking-wider">
            {dict.catalog.comingSoonUpper}
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-black text-white leading-tight">
            {dict.catalog.glassTeaserTitle}
          </h3>
          <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
            {dict.catalog.glassTeaserDesc}
          </p>
        </div>

        <span className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold bg-white text-forest-dark group-hover:bg-gold-light group-hover:text-forest-deep transition-colors self-start sm:self-center shadow-sm">
          <span>{dict.nav.glass}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
