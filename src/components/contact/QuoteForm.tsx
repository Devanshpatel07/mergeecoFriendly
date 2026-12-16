'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { WHATSAPP_NUMBER, buildWhatsAppQuoteUrl } from '@/lib/whatsapp';
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from '@/lib/web3forms';
import { Send, CheckCircle2, MessageCircle, Loader2 } from 'lucide-react';
import type { Dictionary } from '@/lib/i18n';
import { quoteFormSchema, QuoteFormValues } from './quote-form-schema';

const QUOTE_WA_STORAGE_KEY = 'merge_quote_wa_url';

interface QuoteFormProps {
  dict: Dictionary;
}

export function QuoteForm({ dict }: QuoteFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState('');
  const [redirectUrl, setRedirectUrl] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      category: 'Paper Cups',
      quantityRange: '1,000 - 5,000 units',
      honeypot: '',
    },
  });

  useEffect(() => {
    setRedirectUrl(`${window.location.origin}${window.location.pathname}?sent=quote`);
    const params = new URLSearchParams(window.location.search);
    if (params.get('sent') === 'quote') {
      setSuccess(true);
      try {
        const storedUrl = sessionStorage.getItem(QUOTE_WA_STORAGE_KEY);
        setWhatsappFallbackUrl(
          storedUrl ||
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              'Hello Merge Eco-Friendly! I just submitted an inquiry on the website.'
            )}`
        );
      } catch {
        setWhatsappFallbackUrl(`https://wa.me/${WHATSAPP_NUMBER}`);
      }
      window.history.replaceState(null, '', window.location.pathname);
    }
    const handlePageShow = () => setSubmitting(false);
    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  const onSubmit = (data: QuoteFormValues) => {
    if (data.honeypot && data.honeypot.length > 0) return;

    setSubmitting(true);

    const waUrl = buildWhatsAppQuoteUrl({
      name: data.name,
      businessName: data.businessName,
      phone: data.phone,
      category: data.category,
      quantityRange: data.quantityRange,
      message: data.message,
    });
    setWhatsappFallbackUrl(waUrl);

    try {
      sessionStorage.setItem(QUOTE_WA_STORAGE_KEY, waUrl);
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    formRef.current?.submit();
  };

  return (
    <div className="rounded-3xl bg-cream-light border-2 border-forest/15 p-6 sm:p-10 shadow-kraft-lg">
      {success ? (
        <div className="py-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-leaf" />
          </div>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-forest-dark">
            Inquiry Received!
          </h3>
          <p className="text-sm sm:text-base text-ink-light max-w-md mx-auto leading-relaxed">
            {dict.quote.success}
          </p>

          {whatsappFallbackUrl && (
            <div className="pt-2">
              <a
                href={whatsappFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-cream" />
                <span>{dict.quote.openWhatsapp}</span>
              </a>
            </div>
          )}

          <div className="pt-4">
            <button
              type="button"
              onClick={() => setSuccess(false)}
              className="text-xs font-semibold text-forest underline hover:text-forest-light"
            >
              Submit another quote request
            </button>
          </div>
        </div>
      ) : (
        <form
          ref={formRef}
          action={WEB3FORMS_ENDPOINT}
          method="POST"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
          <input type="hidden" name="subject" value="New Quote Request — Merge Eco-Friendly" />
          {redirectUrl && <input type="hidden" name="redirect" value={redirectUrl} />}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="quote-name"
                className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
              >
                {dict.quote.name} *
              </label>
              <input
                id="quote-name"
                type="text"
                {...register('name')}
                placeholder="e.g. Aarti Sharma"
                className="w-full px-4 py-3 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600 font-medium">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-business"
                className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
              >
                {dict.quote.business}
              </label>
              <input
                id="quote-business"
                type="text"
                {...register('businessName')}
                placeholder="e.g. Chai Junction / Caterers"
                className="w-full px-4 py-3 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="quote-phone"
                className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
              >
                {dict.quote.phone} *
              </label>
              <input
                id="quote-phone"
                type="tel"
                {...register('phone')}
                placeholder="e.g. +91 93037 44922"
                className="w-full px-4 py-3 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600 font-medium">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-email"
                className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
              >
                {dict.quote.email}
              </label>
              <input
                id="quote-email"
                type="email"
                {...register('email')}
                placeholder="name@example.com"
                className="w-full px-4 py-3 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600 font-medium">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="quote-category"
                className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
              >
                {dict.quote.category} *
              </label>
              <select
                id="quote-category"
                {...register('category')}
                className="w-full px-4 py-3 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
              >
                <option value="Paper Cups">250 ml Eco-Friendly Paper Cups & Disposables</option>
                <option value="Rosette - Candles">Rosette Handcrafted Soy Wax Candles</option>
                <option value="Rosette - Home Decor">Rosette Jasmonite Home Decor</option>
                <option value="Rosette - Soaps">Rosette Handmade Natural Soaps (Enquiry)</option>
                <option value="Wholesale Combo">Wholesale / Corporate Gifting Combo</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="quote-quantity"
                className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
              >
                {dict.quote.quantity} *
              </label>
              <select
                id="quote-quantity"
                {...register('quantityRange')}
                className="w-full px-4 py-3 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
              >
                <option value="50 - 500 units">Retail (50 - 500 units)</option>
                <option value="1,000 - 5,000 units">1,000 - 5,000 units</option>
                <option value="5,000 - 20,000 units">5,000 - 20,000 units</option>
                <option value="20,000+ units">20,000+ units (Custom Printing)</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="quote-message"
              className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
            >
              {dict.quote.message}
            </label>
            <textarea
              id="quote-message"
              rows={3}
              {...register('message')}
              placeholder="Tell us about custom logo requirements, event dates, or delivery city..."
              className="w-full px-4 py-3 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 px-6 rounded-full text-base font-bold text-cream bg-forest hover:bg-forest-light disabled:opacity-70 shadow-kraft hover:shadow-kraft-lg transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{dict.quote.sending}</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>{dict.quote.submit}</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
