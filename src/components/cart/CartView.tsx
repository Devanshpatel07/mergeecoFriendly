'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  AlertCircle,
  ArrowRight,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  clampCartQuantity,
  MAX_CART_QTY,
  MIN_CART_QTY,
  useCart,
} from '@/context/CartContext';
import { buildCartMailtoUrl, buildCartWhatsAppUrl } from '@/lib/whatsapp';
import { isPlainLeftClick } from '@/lib/useMobileOverlayBack';
import type { Dictionary } from '@/lib/i18n';

interface CartViewProps {
  locale: string;
  dict: Dictionary;
  mode: 'drawer' | 'page';
  onNavigate?: (href?: string) => void;
}

interface CheckoutFormErrors {
  name?: string;
  phone?: string;
  city?: string;
}

export function CartView({ locale, dict, mode, onNavigate }: CartViewProps) {
  const { items, hydrated, updateQuantity, removeItem, clearCart, getTotalItems } = useCart();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<CheckoutFormErrors>({});

  const totalCount = hydrated ? getTotalItems() : 0;
  const pricedItems = items.filter((item) => item.price !== null);
  const unpricedCount = items.length - pricedItems.length;
  const pricedSubtotal = pricedItems.reduce(
    (sum, item) => sum + (item.price ?? 0) * item.quantity,
    0
  );

  const validateCustomer = (): boolean => {
    const nextErrors: CheckoutFormErrors = {};
    if (!name.trim()) nextErrors.name = dict.cart.validation.nameRequired;
    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 10) nextErrors.phone = dict.cart.validation.phoneInvalid;
    if (!city.trim()) nextErrors.city = dict.cart.validation.cityRequired;
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildPayload = () => ({
    items: items.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      unit: item.unit,
      price: item.price,
      note: item.note,
    })),
    customer: {
      name: name.trim(),
      phone: phone.trim(),
      city: city.trim(),
      notes: notes.trim() || undefined,
    },
  });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || !validateCustomer()) return;
    const url = buildCartWhatsAppUrl(buildPayload());
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailRequest = () => {
    if (items.length === 0 || !validateCustomer()) return;
    window.location.href = buildCartMailtoUrl(buildPayload());
  };

  if (!hydrated) {
    return (
      <div className="py-12 text-center text-sm text-ink-muted">
        {dict.cart.title}...
      </div>
    );
  }

  const handleDrawerLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate || !isPlainLeftClick(e)) return;
    e.preventDefault();
    onNavigate(href);
  };

  if (items.length === 0) {
    return (
      <div className="py-12 px-4 text-center space-y-5 max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="font-serif font-bold text-2xl text-forest-dark">
            {dict.cart.emptyTitle}
          </h3>
          <p className="text-sm text-ink-muted leading-relaxed">{dict.cart.emptySubtitle}</p>
        </div>
        <Link
          href={`/${locale}/products`}
          onClick={(e) => handleDrawerLink(e, `/${locale}/products`)}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-cream bg-forest hover:bg-forest-dark shadow-kraft transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
        >
          <span>{dict.cart.browseProducts}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const countSuffix =
    totalCount === 1 ? dict.cart.itemSingleSuffix : dict.cart.itemCountSuffix;

  return (
    <div
      className={
        mode === 'page'
          ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'
          : 'flex flex-col gap-6'
      }
    >
      {/* Cart Items List */}
      <div className={mode === 'page' ? 'lg:col-span-7 space-y-4' : 'space-y-3'}>
        <div className="flex items-center justify-between border-b border-forest/15 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-dark">
            {totalCount} {countSuffix}
          </span>
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-earth-dark hover:text-forest-dark transition-colors px-2.5 py-1 rounded-full hover:bg-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{dict.cart.clearCart}</span>
          </button>
        </div>

        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="rounded-2xl bg-cream-light border border-forest/15 p-3.5 sm:p-4 shadow-sm flex gap-3.5 items-center"
            >
              <Link
                href={`/${locale}/products/${item.slug}`}
                onClick={(e) => handleDrawerLink(e, `/${locale}/products/${item.slug}`)}
                className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-cream-warm border border-forest/10 shrink-0"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/${locale}/products/${item.slug}`}
                    onClick={(e) => handleDrawerLink(e, `/${locale}/products/${item.slug}`)}
                    className="font-serif font-bold text-sm sm:text-base text-forest-dark hover:text-forest transition-colors line-clamp-2 leading-snug"
                  >
                    {item.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`${dict.cart.removeItem}: ${item.name}`}
                    className="p-1.5 rounded-lg text-ink-soft/60 hover:text-earth-dark hover:bg-forest/10 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {item.note && (
                  <p className="text-[11px] font-medium text-ink-muted">{item.note}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-xs font-bold text-earth-dark">
                    {item.price !== null
                      ? `₹${(item.price * item.quantity).toLocaleString('en-IN')}`
                      : dict.cart.priceOnRequest}
                  </span>

                  <div className="inline-flex items-center rounded-full border border-forest/25 bg-cream h-8 px-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label={`${dict.cart.decreaseQty} for ${item.name}`}
                      className="w-6 h-6 inline-flex items-center justify-center rounded-full text-forest-dark hover:bg-forest/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <input
                      type="number"
                      min={MIN_CART_QTY}
                      max={MAX_CART_QTY}
                      value={item.quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        if (!Number.isNaN(val)) {
                          updateQuantity(item.id, clampCartQuantity(val));
                        }
                      }}
                      aria-label={`${dict.cart.qtyLabel} for ${item.name}`}
                      className="w-11 bg-transparent text-center text-xs font-bold text-forest-dark focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`${dict.cart.increaseQty} for ${item.name}`}
                      className="w-6 h-6 inline-flex items-center justify-center rounded-full text-forest-dark hover:bg-forest/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary Card */}
        <div className="rounded-2xl bg-cream-warm border border-forest/15 p-4 space-y-1.5">
          <div className="flex items-center justify-between text-sm font-bold text-forest-dark">
            <span>{dict.cart.subtotal}</span>
            <span>
              {pricedItems.length > 0
                ? `₹${pricedSubtotal.toLocaleString('en-IN')}${
                    unpricedCount > 0 ? ` + ${dict.cart.priceOnRequest}` : ''
                  }`
                : dict.cart.priceOnRequest}
            </span>
          </div>
          {unpricedCount > 0 && (
            <p className="text-xs text-ink-muted leading-relaxed">{dict.cart.unpricedNote}</p>
          )}
        </div>
      </div>

      {/* Order Form & Checkout CTAs */}
      <form
        onSubmit={handleWhatsAppSubmit}
        noValidate
        className={`rounded-3xl bg-cream-light border-2 border-forest/15 p-5 sm:p-6 shadow-kraft space-y-4 ${
          mode === 'page' ? 'lg:col-span-5' : ''
        }`}
      >
        <h3 className="font-serif font-bold text-lg text-forest-dark">
          {dict.cart.customerDetails}
        </h3>

        <div className="space-y-3">
          <div>
            <label
              htmlFor={`cart-name-${mode}`}
              className="block text-[11px] font-bold uppercase tracking-wider text-forest-dark mb-1"
            >
              {dict.cart.nameLabel} *
            </label>
            <input
              id={`cart-name-${mode}`}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={dict.cart.namePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`cart-phone-${mode}`}
              className="block text-[11px] font-bold uppercase tracking-wider text-forest-dark mb-1"
            >
              {dict.cart.phoneLabel} *
            </label>
            <input
              id={`cart-phone-${mode}`}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={dict.cart.phonePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
            />
            {errors.phone && (
              <p role="alert" className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`cart-city-${mode}`}
              className="block text-[11px] font-bold uppercase tracking-wider text-forest-dark mb-1"
            >
              {dict.cart.cityLabel} *
            </label>
            <input
              id={`cart-city-${mode}`}
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={dict.cart.cityPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
            />
            {errors.city && (
              <p role="alert" className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.city}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`cart-notes-${mode}`}
              className="block text-[11px] font-bold uppercase tracking-wider text-forest-dark mb-1"
            >
              {dict.cart.notesLabel}
            </label>
            <textarea
              id={`cart-notes-${mode}`}
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={dict.cart.notesPlaceholder}
              className="w-full px-3.5 py-2 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>
        </div>

        <div className="space-y-2.5 pt-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
          >
            <MessageCircle className="w-5 h-5 fill-cream shrink-0" />
            <span>{dict.cart.sendWhatsapp}</span>
          </button>

          <button
            type="button"
            onClick={handleEmailRequest}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border border-forest/25 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <Mail className="w-4 h-4 text-earth shrink-0" />
            <span>{dict.cart.requestEmail}</span>
          </button>
        </div>

        <p className="text-[11px] text-ink-muted leading-relaxed text-center">
          {dict.cart.checkoutNote}
        </p>
      </form>
    </div>
  );
}
