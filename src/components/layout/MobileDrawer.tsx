import React from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, PhoneCall, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import type { Dictionary } from '@/lib/i18n';

interface MobileDrawerProps {
  locale: string;
  dict: Dictionary;
  isExactPath: (href: string) => boolean;
  isHomePath: boolean;
  rosetteChildren: { href: string; label: string }[];
  mobileProductsOpen: boolean;
  onToggleProducts: () => void;
  onCloseMenu: () => void;
  whatsappUrl: string;
}

export function MobileDrawer({
  locale,
  dict,
  isExactPath,
  isHomePath,
  rosetteChildren,
  mobileProductsOpen,
  onToggleProducts,
  onCloseMenu,
  whatsappUrl,
}: MobileDrawerProps) {
  const { hydrated, getTotalItems } = useCart();
  const totalItems = hydrated ? getTotalItems() : 0;

  return (
    <div className="lg:hidden border-t border-forest/10 bg-cream px-4 pt-3 pb-6 shadow-xl">
      <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
        <Link
          href={`/${locale}`}
          onClick={onCloseMenu}
          className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
            isHomePath
              ? 'text-cream bg-forest shadow-sm'
              : 'text-ink active:bg-forest/10 [@media(hover:hover)]:hover:bg-forest/5'
          }`}
        >
          <span>{dict.nav.home}</span>
          <ChevronRight className="w-4 h-4 opacity-70" />
        </Link>

        {/* Mobile Products Accordion */}
        <div className="rounded-xl border border-forest/10 bg-white/60 overflow-hidden">
          <div className="flex items-center">
            <Link
              href={`/${locale}/products`}
              onClick={onCloseMenu}
              className={`flex-1 flex items-center justify-between px-4 py-3 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                isExactPath(`/${locale}/products`)
                  ? 'text-cream bg-forest'
                  : 'text-ink active:bg-forest/10 [@media(hover:hover)]:hover:bg-forest/5'
              }`}
            >
              <span>{dict.nav.products}</span>
            </Link>
            <button
              type="button"
              onClick={onToggleProducts}
              aria-expanded={mobileProductsOpen}
              aria-label={`${dict.nav.products} submenu`}
              className={`px-4 py-3 border-l border-forest/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                isExactPath(`/${locale}/products`)
                  ? 'bg-forest text-cream'
                  : 'text-forest-dark active:bg-forest/10 [@media(hover:hover)]:hover:bg-forest/5'
              }`}
            >
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-200 ${
                  mobileProductsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {mobileProductsOpen && (
            <div className="px-3 pb-3 pt-1.5 space-y-1 border-t border-forest/10 bg-cream/60">
              <Link
                href={`/${locale}/products/paper-cups`}
                onClick={onCloseMenu}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                  isExactPath(`/${locale}/products/paper-cups`)
                    ? 'text-cream bg-forest shadow-sm'
                    : 'text-ink active:bg-forest/10 [@media(hover:hover)]:hover:bg-forest/5'
                }`}
              >
                <span>{dict.nav.paperCups}</span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </Link>

              <div className="pt-1">
                <Link
                  href={`/${locale}/products/rosette`}
                  onClick={onCloseMenu}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                    isExactPath(`/${locale}/products/rosette`)
                      ? 'text-cream bg-forest shadow-sm'
                      : 'text-forest-dark active:bg-forest/10 [@media(hover:hover)]:hover:bg-forest/5'
                  }`}
                >
                  <span>{dict.nav.rosette}</span>
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </Link>
                <div className="mt-1 ml-3 pl-3 border-l-2 border-forest/20 space-y-1">
                  {rosetteChildren.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={onCloseMenu}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                        isExactPath(child.href)
                          ? 'text-cream bg-forest shadow-sm'
                          : 'text-ink-muted active:bg-forest/10 [@media(hover:hover)]:hover:bg-forest/5'
                      }`}
                    >
                      <span>{child.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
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
          {
            href: `/${locale}/cart`,
            label: totalItems > 0 ? `${dict.cart.title} (${totalItems})` : dict.cart.title,
            isCart: true,
          },
        ].map((link) => {
          const active = isExactPath(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onCloseMenu}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                active
                  ? 'text-cream bg-forest shadow-sm'
                  : 'text-ink active:bg-forest/10 [@media(hover:hover)]:hover:bg-forest/5'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {link.isCart && <ShoppingCart className="w-4 h-4" />}
                <span>{link.label}</span>
              </span>
              <ChevronRight className="w-4 h-4 opacity-70" />
            </Link>
          );
        })}

        <div className="pt-3 mt-2 border-t border-forest/10">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl text-base font-bold text-cream bg-earth active:bg-earth-dark shadow-md"
          >
            <PhoneCall className="w-5 h-5" />
            <span>{dict.nav.orderNow} (WhatsApp)</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
