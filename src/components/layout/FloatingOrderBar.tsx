'use client';

import React from 'react';
import { MessageCircle, Instagram, ShoppingBag } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import { getInstagramProfileUrl } from '@/lib/instagram';
import { useCart } from '@/context/CartContext';
import type { Dictionary } from '@/lib/i18n';

interface FloatingOrderBarProps {
  dict: Dictionary;
}

export function FloatingOrderBar({ dict }: FloatingOrderBarProps) {
  const { hydrated, getTotalItems, openDrawer } = useCart();
  const totalItems = hydrated ? getTotalItems() : 0;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Merge Eco-Friendly! I am interested in ordering paper cups / handmade products.'
  )}`;

  const countSuffix =
    totalItems === 1 ? dict.cart.itemSingleSuffix : dict.cart.itemCountSuffix;

  return (
    <>
      <div className="hidden md:flex items-center gap-3 fixed bottom-6 right-6 z-40">
        {totalItems > 0 && (
          <button
            type="button"
            onClick={openDrawer}
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-forest text-cream shadow-2xl border border-gold-light/50 hover:bg-forest-dark hover:scale-105 transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-forest/40"
            aria-label={`${dict.cart.openCartLabel} (${totalItems} ${countSuffix})`}
          >
            <ShoppingBag className="w-5 h-5 text-gold-light" />
            <span className="text-sm font-bold tracking-wide">
              {dict.cart.title} ({totalItems})
            </span>
          </button>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-cream shadow-2xl hover:bg-[#1EBE5D] hover:scale-105 transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
          aria-label="Chat on WhatsApp with Merge Eco-Friendly Bhopal"
        >
          <MessageCircle className="w-6 h-6 fill-cream" />
          <span className="text-sm font-bold tracking-wide">Chat on WhatsApp</span>
        </a>
      </div>

      {totalItems > 0 && (
        <button
          type="button"
          onClick={openDrawer}
          className="md:hidden fixed bottom-16 right-3 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full bg-forest text-cream text-xs font-extrabold shadow-xl border border-gold-light/50 active:scale-95 transition-all"
          aria-label={`${dict.cart.openCartLabel} (${totalItems} ${countSuffix})`}
        >
          <ShoppingBag className="w-4 h-4 text-gold-light" />
          <span>
            {dict.cart.title} ({totalItems})
          </span>
        </button>
      )}

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-cream/95 backdrop-blur-md border-t border-forest/15 px-3 py-2.5 shadow-2xl">
        <div className="grid grid-cols-2 gap-2.5 max-w-sm mx-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-full text-xs font-extrabold text-cream bg-[#25D366] shadow-sm active:scale-95 transition-all"
            aria-label="Order on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 fill-cream shrink-0" />
            <span className="truncate">Order on WhatsApp</span>
          </a>

          <a
            href={getInstagramProfileUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-full text-xs font-extrabold text-forest bg-cream-warm border border-forest/20 shadow-sm active:scale-95 transition-all"
            aria-label="Order on Instagram"
          >
            <Instagram className="w-4 h-4 text-earth shrink-0" />
            <span className="truncate">Instagram DM</span>
          </a>
        </div>
      </div>
    </>
  );
}
