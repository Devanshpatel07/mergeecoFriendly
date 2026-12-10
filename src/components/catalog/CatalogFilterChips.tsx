import React from 'react';
import Link from 'next/link';
import { Coffee, Droplets, Flame, Home, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Dictionary } from '@/lib/i18n';

export type FilterParent = 'all' | 'paper-cups' | 'rosette';
export type FilterRosetteChild = 'all' | 'candles' | 'home-decor' | 'soaps';

interface CatalogFilterChipsProps {
  locale: string;
  dict: Dictionary;
  activeParent: FilterParent;
  activeChild?: FilterRosetteChild;
}

export function CatalogFilterChips({
  locale,
  dict,
  activeParent,
  activeChild = 'all',
}: CatalogFilterChipsProps) {
  const parentChips: {
    id: FilterParent;
    label: string;
    href: string;
    icon: React.ElementType;
  }[] = [
    { id: 'all', label: dict.catalog.allProductsTab, href: `/${locale}/products`, icon: LayoutGrid },
    {
      id: 'paper-cups',
      label: dict.catalog.cupsTab,
      href: `/${locale}/products/paper-cups`,
      icon: Coffee,
    },
    { id: 'rosette', label: dict.catalog.rosetteTab, href: `/${locale}/products/rosette`, icon: Flame },
  ];

  const rosetteChildren: {
    id: FilterRosetteChild;
    label: string;
    href: string;
    icon: React.ElementType;
  }[] = [
    {
      id: 'all',
      label: dict.catalog.allRosetteTab,
      href: `/${locale}/products/rosette`,
      icon: LayoutGrid,
    },
    {
      id: 'candles',
      label: dict.catalog.candlesTab,
      href: `/${locale}/products/rosette/candles`,
      icon: Flame,
    },
    {
      id: 'home-decor',
      label: dict.catalog.decorTab,
      href: `/${locale}/products/rosette/home-decor`,
      icon: Home,
    },
    {
      id: 'soaps',
      label: dict.catalog.soapsTab,
      href: `/${locale}/products/rosette/soaps`,
      icon: Droplets,
    },
  ];

  return (
    <div className="space-y-4">
      <nav
        aria-label="Product family filter"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
      >
        {parentChips.map((chip) => {
          const Icon = chip.icon;
          const active = activeParent === chip.id;
          return (
            <Link
              key={chip.id}
              href={chip.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest',
                active
                  ? 'bg-forest text-cream shadow-md'
                  : 'bg-cream text-ink hover:text-forest hover:bg-forest/10 border border-forest/15'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{chip.label}</span>
            </Link>
          );
        })}
      </nav>

      {activeParent === 'rosette' && (
        <nav
          aria-label="Rosette category filter"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {rosetteChildren.map((child) => {
            const Icon = child.icon;
            const active = activeChild === child.id;
            return (
              <Link
                key={child.id}
                href={child.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest',
                  active
                    ? 'bg-forest-dark text-cream shadow-sm ring-2 ring-gold-light/60'
                    : 'bg-cream-light text-forest-dark hover:bg-forest/10 border border-forest/20'
                )}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{child.label}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
