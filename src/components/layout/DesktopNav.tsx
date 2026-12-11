import React from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { Dictionary } from '@/lib/i18n';

interface DesktopNavProps {
  locale: string;
  dict: Dictionary;
  isExactPath: (href: string) => boolean;
  isHomePath: boolean;
  isProductsSection: boolean;
  rosetteChildren: { href: string; label: string }[];
  dropdownRef: React.RefObject<HTMLDivElement>;
  desktopProductsOpen: boolean;
  clickOpen: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onToggleClick: () => void;
  onCloseMenu: () => void;
}

export function DesktopNav({
  locale,
  dict,
  isExactPath,
  isHomePath,
  isProductsSection,
  rosetteChildren,
  dropdownRef,
  desktopProductsOpen,
  clickOpen,
  onEnter,
  onLeave,
  onToggleClick,
  onCloseMenu,
}: DesktopNavProps) {
  return (
    <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label="Main Navigation">
      <Link
        href={`/${locale}`}
        className={`whitespace-nowrap px-3 xl:px-3.5 py-2 rounded-full text-[13px] xl:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
          isHomePath
            ? 'text-cream bg-forest shadow-sm'
            : 'text-ink [@media(hover:hover)]:hover:text-forest [@media(hover:hover)]:hover:bg-forest/5'
        }`}
      >
        {dict.nav.home}
      </Link>

      {/* Products Parent / Child Dropdown */}
      <div
        ref={dropdownRef}
        className="relative"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <div
          className={`inline-flex items-center rounded-full transition-colors ${
            isProductsSection
              ? 'text-cream bg-forest shadow-sm'
              : 'text-ink [@media(hover:hover)]:hover:text-forest [@media(hover:hover)]:hover:bg-forest/5'
          }`}
        >
          <Link
            href={`/${locale}/products`}
            onClick={onCloseMenu}
            className="whitespace-nowrap pl-3 xl:pl-3.5 pr-1 py-2 text-[13px] xl:text-sm font-medium rounded-l-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            {dict.nav.products}
          </Link>
          <button
            type="button"
            onClick={onToggleClick}
            aria-expanded={desktopProductsOpen}
            aria-haspopup="true"
            aria-label={`${dict.nav.products} menu`}
            className="pl-0.5 pr-2.5 py-2 rounded-r-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                desktopProductsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {(desktopProductsOpen || clickOpen) && (
          <div
            className="absolute left-0 top-full mt-2 w-64 rounded-2xl bg-cream border border-forest/15 shadow-xl p-2 z-50"
            role="menu"
          >
            <Link
              href={`/${locale}/products`}
              onClick={onCloseMenu}
              role="menuitem"
              className={`block px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                isExactPath(`/${locale}/products`)
                  ? 'bg-forest text-cream'
                  : 'text-forest-dark [@media(hover:hover)]:hover:bg-forest/10'
              }`}
            >
              {dict.catalog.allProductsTab}
            </Link>

            <div className="my-1.5 border-t border-forest/10" />

            <Link
              href={`/${locale}/products/paper-cups`}
              onClick={onCloseMenu}
              role="menuitem"
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                isExactPath(`/${locale}/products/paper-cups`)
                  ? 'bg-forest text-cream'
                  : 'text-ink [@media(hover:hover)]:hover:bg-forest/10 [@media(hover:hover)]:hover:text-forest-dark'
              }`}
            >
              <span>{dict.nav.paperCups}</span>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </Link>

            <div className="mt-1.5 pt-1.5 border-t border-forest/10">
              <Link
                href={`/${locale}/products/rosette`}
                onClick={onCloseMenu}
                role="menuitem"
                className={`flex items-center justify-between px-3.5 py-2 rounded-xl text-sm font-bold transition-colors ${
                  isExactPath(`/${locale}/products/rosette`)
                    ? 'bg-forest text-cream'
                    : 'text-forest-dark [@media(hover:hover)]:hover:bg-forest/10'
                }`}
              >
                <span>{dict.nav.rosette}</span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </Link>

              <div className="mt-1 ml-3 pl-3 border-l-2 border-forest/15 space-y-1">
                {rosetteChildren.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={onCloseMenu}
                    role="menuitem"
                    className={`block px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      isExactPath(child.href)
                        ? 'bg-forest text-cream'
                        : 'text-ink-muted [@media(hover:hover)]:hover:bg-forest/10 [@media(hover:hover)]:hover:text-forest-dark'
                    }`}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {[
        { href: `/${locale}/about`, label: dict.nav.about },
        { href: `/${locale}/factory`, label: dict.nav.factory },
        { href: `/${locale}/contact`, label: dict.nav.contact },
      ].map((link) => {
        const active = isExactPath(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`whitespace-nowrap px-3 xl:px-3.5 py-2 rounded-full text-[13px] xl:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
              active
                ? 'text-cream bg-forest shadow-sm'
                : 'text-ink [@media(hover:hover)]:hover:text-forest [@media(hover:hover)]:hover:bg-forest/5'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
