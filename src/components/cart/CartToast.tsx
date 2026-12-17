'use client';

import React from 'react';
import { CheckCircle2, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import type { Dictionary } from '@/lib/i18n';

interface CartToastProps {
  dict: Dictionary;
}

export function CartToast({ dict }: CartToastProps) {
  const { toastMessage, dismissToast, openDrawer, getTotalItems, isDrawerOpen } = useCart();

  if (!toastMessage || isDrawerOpen) return null;

  const totalItems = getTotalItems();

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-28 md:bottom-24 right-3 md:right-6 z-40 max-w-xs w-auto rounded-2xl bg-forest-deep text-cream px-4 py-3 shadow-2xl border border-gold-light/40 flex items-center gap-3"
    >
      <CheckCircle2 className="w-5 h-5 text-earth-light shrink-0" />
      <div className="text-xs sm:text-sm font-semibold leading-tight">{toastMessage}</div>
      <button
        type="button"
        onClick={() => {
          dismissToast();
          openDrawer();
        }}
        className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cream text-forest-deep text-xs font-bold hover:bg-cream-warm transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
      >
        <ShoppingBag className="w-3 h-3" />
        <span>({totalItems})</span>
      </button>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="p-1 rounded-full text-cream/70 hover:text-cream hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
