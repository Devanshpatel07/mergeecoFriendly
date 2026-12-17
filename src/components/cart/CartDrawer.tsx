'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { isPlainLeftClick, useMobileOverlayBack } from '@/lib/useMobileOverlayBack';
import { CartView } from './CartView';
import type { Dictionary } from '@/lib/i18n';

interface CartDrawerProps {
  locale: string;
  dict: Dictionary;
}

export function CartDrawer({ locale, dict }: CartDrawerProps) {
  const { isDrawerOpen, closeDrawer } = useCart();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { requestClose } = useMobileOverlayBack({
    isOpen: isDrawerOpen,
    onClose: closeDrawer,
    overlayId: 'cart-drawer',
  });
  const backLabel = locale === 'hi' ? 'वापस' : 'Back';

  useEffect(() => {
    if (!isDrawerOpen) return;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, requestClose]);

  if (!isDrawerOpen) return null;

  const handleViewFullCartClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    requestClose(`/${locale}/cart`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-forest-deep/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={dict.cart.title}
      onClick={() => requestClose()}
    >
      <div
        className="w-full max-w-lg h-full bg-cream shadow-2xl border-l border-forest/20 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-3.5 sm:px-5 py-3.5 sm:py-4 border-b border-forest/15 bg-cream-light flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => requestClose()}
              aria-label={locale === 'hi' ? 'कार्ट बंद करें' : 'Back from cart'}
              className="sm:hidden inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-full bg-cream-warm border border-forest/20 text-xs font-bold text-forest-dark active:scale-95 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{backLabel}</span>
            </button>
            <ShoppingBag className="w-5 h-5 text-forest hidden sm:block shrink-0" />
            <h2 className="font-serif font-bold text-base sm:text-xl text-forest-dark whitespace-nowrap">
              {dict.cart.title}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href={`/${locale}/cart`}
              onClick={handleViewFullCartClick}
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border border-forest/15 transition-colors whitespace-nowrap"
            >
              <span>{dict.cart.viewFullCart}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => requestClose()}
              aria-label="Close cart drawer"
              className="hidden sm:inline-flex p-2 rounded-full text-ink hover:bg-forest/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-5 py-5">
          <CartView
            locale={locale}
            dict={dict}
            mode="drawer"
            onNavigate={(href) => requestClose(href)}
          />
        </div>
      </div>
    </div>
  );
}
