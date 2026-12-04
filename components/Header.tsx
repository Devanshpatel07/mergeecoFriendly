'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LanguageToggle } from '@/components/LanguageToggle';
import { Menu, X, PhoneCall, ChevronRight, ChevronDown } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

interface HeaderProps {
  locale: string;
  dict: any;
}

export function Header({ locale, dict }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [clickOpen, setClickOpen] = useState(false);
  const desktopProductsOpen = hoverOpen || clickOpen;
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const normalizedPath = (pathname || '').replace(/\/+$/, '') || '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change and keep accordion expanded only when inside products
  useEffect(() => {
    setMobileMenuOpen(false);
    setHoverOpen(false);
    setClickOpen(false);
    setMobileProductsOpen(normalizedPath.startsWith(`/${locale}/products`));
  }, [normalizedPath, locale]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHoverOpen(false);
        setClickOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setHoverOpen(false);
        setClickOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  const isExactPath = (href: string) => normalizedPath === href.replace(/\/+$/, '');
  const isProductsSection = normalizedPath.startsWith(`/${locale}/products`);

  const rosetteChildren = [
    { href: `/${locale}/products/rosette/candles`, label: dict.nav.candles },
    { href: `/${locale}/products/rosette/home-decor`, label: dict.nav.homeDecor },
    { href: `/${locale}/products/rosette/soaps`, label: dict.nav.soaps },
  ];

  const handleDesktopEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHoverOpen(true);
  };

  const handleDesktopLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setHoverOpen(false);
    }, 120);
  };

  const closeDesktopMenu = () => {
    setHoverOpen(false);
    setClickOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-md border-b border-forest/10 py-2.5'
          : 'bg-cream border-b border-forest/10 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-lg"
          >
            <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-full shadow-sm border border-forest/20 shrink-0">
              <Image
                src="/images/logo/logo-square.png"
                alt="Merge Eco-Friendly Pvt. Ltd. Logo"
                fill
                sizes="(max-width: 768px) 48px, 56px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-black text-xl md:text-2xl text-gold tracking-tight leading-none group-hover:text-gold-dark transition-colors">
                MERGE
              </span>
              <span className="text-[10px] md:text-xs font-bold text-gold-dark uppercase tracking-widest leading-tight mt-0.5">
                Eco-Friendly Pvt. Ltd.
              </span>
              <span className="text-[9px] text-gold-dark/90 font-semibold hidden sm:inline">
                Bhopal, India
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label="Main Navigation">
            <Link
              href={`/${locale}`}
              className={`whitespace-nowrap px-3 xl:px-3.5 py-2 rounded-full text-[13px] xl:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                isExactPath(`/${locale}`)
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
              onMouseEnter={handleDesktopEnter}
              onMouseLeave={handleDesktopLeave}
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
                  onClick={closeDesktopMenu}
                  className="whitespace-nowrap pl-3 xl:pl-3.5 pr-1 py-2 text-[13px] xl:text-sm font-medium rounded-l-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  {dict.nav.products}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    if (clickOpen) {
                      closeDesktopMenu();
                    } else {
                      setClickOpen(true);
                    }
                  }}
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

              {desktopProductsOpen && (
                <div
                  className="absolute left-0 top-full mt-2 w-64 rounded-2xl bg-cream border border-forest/15 shadow-xl p-2 z-50"
                  role="menu"
                >
                  <Link
                    href={`/${locale}/products`}
                    onClick={closeDesktopMenu}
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
                    onClick={closeDesktopMenu}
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
                      onClick={closeDesktopMenu}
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
                          onClick={closeDesktopMenu}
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

          {/* Actions: Lang toggle & Order Now */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <LanguageToggle currentLocale={locale} />
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Merge Eco-Friendly! I would like to place an order.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-cream bg-earth hover:bg-earth-dark shadow-sm hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earth"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{dict.nav.orderNow}</span>
            </a>
          </div>

          {/* Mobile & Tablet Menu Button */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <LanguageToggle currentLocale={locale} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-xl text-ink active:bg-forest/15 [@media(hover:hover)]:hover:text-forest [@media(hover:hover)]:hover:bg-forest/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-forest/10 bg-cream px-4 pt-3 pb-6 shadow-xl">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            <Link
              href={`/${locale}`}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                isExactPath(`/${locale}`)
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
                  onClick={() => setMobileMenuOpen(false)}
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
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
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
                    onClick={() => setMobileMenuOpen(false)}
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
                      onClick={() => setMobileMenuOpen(false)}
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
                          onClick={() => setMobileMenuOpen(false)}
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
            ].map((link) => {
              const active = isExactPath(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                    active
                      ? 'text-cream bg-forest shadow-sm'
                      : 'text-ink active:bg-forest/10 [@media(hover:hover)]:hover:bg-forest/5'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-forest/10">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hello Merge Eco-Friendly! I would like to place an order.'
                )}`}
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
      )}
    </header>
  );
}
