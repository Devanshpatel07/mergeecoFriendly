'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { CartView } from './CartView';
import type { Dictionary } from '@/lib/i18n';

interface CartDrawerProps {
  locale: string;
  dict: Dictionary;
}

export function CartDrawer({ locale, dict }: CartDrawerProps) {
  const { isDrawerOpen, closeDrawer } = useCart();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-forest-deep/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={dict.cart.title}
      onClick={closeDrawer}
    >
      <div
        className="w-full max-w-lg h-full bg-cream shadow-2xl border-l border-forest/20 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-forest/15 bg-cream-light flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-forest" />
            <h2 className="font-serif font-bold text-xl text-forest-dark">{dict.cart.title}</h2>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/${locale}/cart`}
              onClick={closeDrawer}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border border-forest/15 transition-colors"
            >
              <span>{dict.cart.viewFullCart}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeDrawer}
              aria-label="Close cart drawer"
              className="p-2 rounded-full text-ink hover:bg-forest/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <CartView locale={locale} dict={dict} mode="drawer" onNavigate={closeDrawer} />
        </div>
      </div>
    </div>
  );
}
