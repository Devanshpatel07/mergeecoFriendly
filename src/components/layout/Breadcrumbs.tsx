import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { MobileBackButton } from './MobileBackButton';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = 'mb-8' }: BreadcrumbsProps) {
  const parentItem = [...items].slice(0, -1).reverse().find((item) => Boolean(item.href));
  const fallbackHref = parentItem?.href || items[0]?.href || '/en';

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-1.5">
        <MobileBackButton fallbackHref={fallbackHref} />
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-ink min-w-0">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5 min-w-0">
                {idx > 0 && (
                  <ChevronRight className="w-3.5 h-3.5 text-ink/50 shrink-0" aria-hidden="true" />
                )}
                {isLast || !item.href ? (
                  <span className="font-bold text-forest-dark truncate">{item.label}</span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-forest font-medium text-ink transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
