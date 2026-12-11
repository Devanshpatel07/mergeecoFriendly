'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, Minus, Plus, ShoppingCart } from 'lucide-react';
import { clampCartQuantity, MAX_CART_QTY, MIN_CART_QTY, useCart } from '@/context/CartContext';
import type { Dictionary } from '@/lib/i18n';
import type { AddToCartInput } from '@/types/cart';

export interface AddToCartLabels {
  addToCart: string;
  added: string;
  addedToast: string;
  comingSoon: string;
  qtyLabel: string;
  decreaseQty: string;
  increaseQty: string;
}

export function getAddToCartLabels(dict?: Dictionary): AddToCartLabels {
  return {
    addToCart: dict?.cart?.addToCart || 'Add to Cart',
    added: dict?.cart?.added || 'Added ✓',
    addedToast: dict?.cart?.addedToast || 'Added to cart',
    comingSoon: dict?.cart?.comingSoon || 'Coming Soon',
    qtyLabel: dict?.cart?.qtyLabel || 'Quantity',
    decreaseQty: dict?.cart?.decreaseQty || 'Decrease quantity',
    increaseQty: dict?.cart?.increaseQty || 'Increase quantity',
  };
}

export interface AddToCartControlsProps {
  item: Omit<AddToCartInput, 'quantity'>;
  inStock?: boolean;
  labels: AddToCartLabels;
  variant?: 'compact' | 'full';
}

export function AddToCartControls({
  item,
  inStock = true,
  labels,
  variant = 'compact',
}: AddToCartControlsProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [inputText, setInputText] = useState('1');
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const syncQuantity = (next: number) => {
    const clamped = clampCartQuantity(next);
    setQuantity(clamped);
    setInputText(String(clamped));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setInputText(raw);
    if (/^\d+$/.test(raw)) {
      const num = parseInt(raw, 10);
      if (num >= MIN_CART_QTY && num <= MAX_CART_QTY) {
        setQuantity(num);
      }
    }
  };

  const handleInputBlur = () => {
    const parsed = parseInt(inputText, 10);
    syncQuantity(Number.isNaN(parsed) ? MIN_CART_QTY : parsed);
  };

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inStock) return;
    const parsed = parseInt(inputText, 10);
    const validQty = clampCartQuantity(Number.isNaN(parsed) ? quantity : parsed);
    syncQuantity(validQty);
    addItem({ ...item, quantity: validQty }, labels.addedToast);
    setJustAdded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setJustAdded(false), 1400);
  };

  const isCompact = variant === 'compact';

  if (!inStock) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={`${item.name} — ${labels.comingSoon}`}
        className={`w-full rounded-full font-bold bg-cream-dark text-ink-soft/60 border border-forest/15 cursor-not-allowed opacity-70 inline-flex items-center justify-center gap-2 ${
          isCompact ? 'py-2.5 px-4 text-xs' : 'py-3.5 px-6 text-sm'
        }`}
      >
        <ShoppingCart className={isCompact ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
        <span>{labels.comingSoon}</span>
      </button>
    );
  }

  return (
    <div
      className={`flex items-center gap-2 ${isCompact ? 'w-full' : 'w-full sm:w-auto'}`}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className={`inline-flex items-center rounded-full border border-forest/25 bg-cream shrink-0 ${
          isCompact ? 'h-9 px-1' : 'h-11 px-1.5'
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            syncQuantity(quantity - 1);
          }}
          aria-label={`${labels.decreaseQty} for ${item.name}`}
          className={`inline-flex items-center justify-center rounded-full text-forest-dark hover:bg-forest/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
            isCompact ? 'w-7 h-7' : 'w-8 h-8'
          }`}
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <input
          type="number"
          min={MIN_CART_QTY}
          max={MAX_CART_QTY}
          value={inputText}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onClick={(e) => e.stopPropagation()}
          aria-label={`${labels.qtyLabel} for ${item.name}`}
          className={`bg-transparent text-center font-bold text-forest-dark focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
            isCompact ? 'w-9 text-xs' : 'w-12 text-sm'
          }`}
        />

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            syncQuantity(quantity + 1);
          }}
          aria-label={`${labels.increaseQty} for ${item.name}`}
          className={`inline-flex items-center justify-center rounded-full text-forest-dark hover:bg-forest/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
            isCompact ? 'w-7 h-7' : 'w-8 h-8'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        aria-label={`${labels.addToCart}: ${item.name}`}
        className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full font-bold transition-all shadow-sm hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest border ${
          justAdded
            ? 'bg-earth text-cream border-earth'
            : 'bg-forest hover:bg-forest-dark text-cream border-gold-light/50'
        } ${isCompact ? 'h-9 px-3.5 text-xs' : 'h-11 px-6 text-sm sm:text-base'}`}
      >
        {justAdded ? (
          <>
            <Check className="w-4 h-4 shrink-0" />
            <span className="truncate">{labels.added}</span>
          </>
        ) : (
          <>
            <ShoppingCart className={isCompact ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'} />
            <span className="truncate">{labels.addToCart}</span>
          </>
        )}
      </button>
    </div>
  );
}
