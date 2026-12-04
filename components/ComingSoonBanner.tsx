import React from 'react';
import { Coffee, Droplets, Home, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ComingSoonBannerProps {
  title: string;
  subtitle?: string;
  badge?: string;
  icon?: 'cup' | 'droplet' | 'home' | 'camera';
  ratio?: '16/10' | '4/3' | 'square';
  className?: string;
}

export function ComingSoonBanner({
  title,
  subtitle,
  badge,
  icon = 'cup',
  ratio = '4/3',
  className,
}: ComingSoonBannerProps) {
  const ratioClass =
    ratio === '16/10'
      ? 'aspect-[16/10]'
      : ratio === 'square'
        ? 'aspect-square'
        : 'aspect-[4/3]';

  const IconComponent =
    icon === 'droplet'
      ? Droplets
      : icon === 'home'
        ? Home
        : icon === 'camera'
          ? Camera
          : Coffee;

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden flex flex-col items-center justify-center text-center p-6 sm:p-8',
        'bg-gradient-to-br from-forest via-forest-dark to-leaf-dark text-white',
        ratioClass,
        className
      )}
    >
      <div className="relative z-10 flex flex-col items-center gap-3 max-w-sm">
        <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shadow-sm">
          <IconComponent className="w-6 h-6 text-gold-light" aria-hidden="true" />
        </div>

        <div className="h-1 w-16 rounded-full bg-gold-light" />

        {badge && (
          <span className="inline-block px-3 py-1 rounded-full bg-gold-light text-forest-deep text-[11px] font-extrabold uppercase tracking-widest shadow-sm">
            {badge}
          </span>
        )}

        <p className="font-serif font-bold text-lg sm:text-xl text-white leading-snug">
          {title}
        </p>

        {subtitle && (
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
