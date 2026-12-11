'use client';

import React, { useEffect, useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import type { Dictionary } from '@/lib/i18n';

interface CartHeaderButtonProps {
  dict: Dictionary;
  compact?: boolean;
}

export function CartHeaderButton({ dict, compact = false }: CartHeaderButtonProps) {
  const { hydrated, getTotalItems, openDrawer, cartBounceKey } = useCart();
  const [bouncing, setBouncing] = useState(false);

  const totalItems = hydrated ? getTotalItems() : 0;

  useEffect(() => {
    if (cartBounceKey === 0) return;
    setBouncing(true);
    const timer = window.setTimeout(() => setBouncing(false), 380);
    return () => window.clearTimeout(timer);
  }, [cartBounceKey]);

  const countSuffix =
    totalItems === 1 ? dict.cart.itemSingleSuffix : dict.cart.itemCountSuffix;

  return (
    <button
      type="button"
      onClick={openDrawer}
      aria-label={`${dict.cart.openCartLabel}${totalItems > 0 ? ` (${totalItems} ${countSuffix})` : ''}`}
      className={`relative inline-flex items-center justify-center rounded-full border border-forest/20 bg-cream-warm text-forest-dark hover:bg-forest/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
        compact ? 'w-10 h-10' : 'h-10 px-3.5 gap-2 text-sm font-semibold'
      }`}
    >
      <ShoppingCart className="w-4 h-4 text-forest shrink-0" />
      {!compact && <span className="hidden xl:inline">{dict.cart.title}</span>}
      {totalItems > 0 && (
        <span
          className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-forest text-cream text-[11px] font-bold leading-none transition-transform duration-200 motion-reduce:transition-none ${
            compact ? 'absolute -top-1 -right-1 shadow-sm' : ''
          } ${bouncing ? 'scale-125 motion-reduce:scale-100' : 'scale-100'}`}
        >
          {totalItems > 999 ? '999+' : totalItems}
        </span>
      )}
    </button>
  );
}
