'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, PhoneCall } from 'lucide-react';
import { LanguageToggle } from './LanguageToggle';
import { DesktopNav } from './DesktopNav';
import { MobileDrawer } from './MobileDrawer';
import { CartHeaderButton } from '@/components/cart/CartHeaderButton';
import { useCart } from '@/context/CartContext';
import { recordInAppNavigation, useMobileOverlayBack } from '@/lib/useMobileOverlayBack';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import type { Dictionary } from '@/lib/i18n';

interface HeaderProps {
  locale: string;
  dict: Dictionary;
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
  const lastRecordedPathRef = useRef<string | null>(null);
  const pathname = usePathname();
  const { isDrawerOpen } = useCart();

  const normalizedPath = (pathname || '').replace(/\/+$/, '') || '/';
  const closeMobileMenuState = useCallback(() => setMobileMenuOpen(false), []);
  const { requestClose: requestCloseMobileMenu } = useMobileOverlayBack({
    isOpen: mobileMenuOpen,
    onClose: closeMobileMenuState,
    overlayId: 'mobile-menu',
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (lastRecordedPathRef.current !== normalizedPath) {
      lastRecordedPathRef.current = normalizedPath;
      recordInAppNavigation();
    }
    setMobileMenuOpen(false);
    setHoverOpen(false);
    setClickOpen(false);
    setMobileProductsOpen(normalizedPath.startsWith(`/${locale}/products`));
  }, [normalizedPath, locale]);

  useEffect(() => {
    if (isDrawerOpen && mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }, [isDrawerOpen, mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHoverOpen(false);
        setClickOpen(false);
        if (mobileMenuOpen) requestCloseMobileMenu();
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
  }, [mobileMenuOpen, requestCloseMobileMenu]);

  const isExactPath = (href: string) => normalizedPath === href.replace(/\/+$/, '');
  const isHomePath = isExactPath(`/${locale}`) || isExactPath(`/${locale}/home`);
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
    closeTimerRef.current = setTimeout(() => setHoverOpen(false), 120);
  };

  const closeDesktopMenu = () => {
    setHoverOpen(false);
    setClickOpen(false);
  };

  const orderWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Merge Eco-Friendly! I would like to place an order.'
  )}`;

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
          <Link
            href={`/${locale}`}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-lg"
          >
            <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-full shadow-sm border border-forest/20 shrink-0">
              <Image
                src="/assets/images/brand/logo-square.webp"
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

          <DesktopNav
            locale={locale}
            dict={dict}
            isExactPath={isExactPath}
            isHomePath={isHomePath}
            isProductsSection={isProductsSection}
            rosetteChildren={rosetteChildren}
            dropdownRef={dropdownRef}
            desktopProductsOpen={desktopProductsOpen}
            clickOpen={clickOpen}
            onEnter={handleDesktopEnter}
            onLeave={handleDesktopLeave}
            onToggleClick={() => (clickOpen ? closeDesktopMenu() : setClickOpen(true))}
            onCloseMenu={closeDesktopMenu}
          />

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <LanguageToggle currentLocale={locale} />
            <CartHeaderButton dict={dict} />
            <a
              href={orderWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-cream bg-earth hover:bg-earth-dark shadow-sm hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earth"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{dict.nav.orderNow}</span>
            </a>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
            <CartHeaderButton dict={dict} compact />
            <LanguageToggle currentLocale={locale} />
            <button
              type="button"
              onClick={() => (mobileMenuOpen ? requestCloseMobileMenu() : setMobileMenuOpen(true))}
              className="p-2 rounded-xl text-ink active:bg-forest/15 [@media(hover:hover)]:hover:text-forest [@media(hover:hover)]:hover:bg-forest/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <MobileDrawer
          locale={locale}
          dict={dict}
          isExactPath={isExactPath}
          isHomePath={isHomePath}
          rosetteChildren={rosetteChildren}
          mobileProductsOpen={mobileProductsOpen}
          onToggleProducts={() => setMobileProductsOpen((prev) => !prev)}
          onCloseMenu={() => requestCloseMobileMenu()}
          onNavigate={(href) => requestCloseMobileMenu(href)}
          whatsappUrl={orderWhatsappUrl}
        />
      )}
    </header>
  );
}
