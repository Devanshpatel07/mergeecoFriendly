'use client';

import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { submitWeb3Form } from '@/lib/web3forms';
import type { Dictionary } from '@/lib/i18n';

interface ContactFormProps {
  dict?: Dictionary;
}

export function ContactForm({ dict }: ContactFormProps) {
  const [result, setResult] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitting, setSubmitting] = useState(false);

  const labels = dict?.contactForm ?? {
    nameLabel: 'Your Name',
    namePlaceholder: 'e.g. Aarti Sharma',
    emailLabel: 'Email Address',
    emailPlaceholder: 'name@example.com',
    messageLabel: 'Message / Inquiry',
    messagePlaceholder: 'Tell us which products you need, quantity, or city...',
    submit: 'Submit',
    sending: 'Sending...',
    success: 'Success! Your message has been sent.',
    error: 'Error sending message. Please try again or reach us on WhatsApp.',
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitting(true);
    setResult('');
    setStatus('idle');

    try {
      const formData = new FormData(form);
      formData.append('subject', 'New Contact Inquiry — Merge Eco-Friendly Website');
      const data = await submitWeb3Form(formData);

      if (data.success) {
        setStatus('success');
        setResult(labels.success);
        form.reset();
      } else {
        setStatus('error');
        setResult(data.message || labels.error);
      }
    } catch {
      setStatus('error');
      setResult(labels.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl bg-cream-light border-2 border-forest/15 p-6 sm:p-8 lg:p-10 shadow-kraft-lg space-y-5"
    >
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="home-contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
          >
            {labels.nameLabel} *
          </label>
          <input
            id="home-contact-name"
            type="text"
            name="name"
            required
            placeholder={labels.namePlaceholder}
            className="w-full px-4 py-3 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
          />
        </div>

        <div>
          <label
            htmlFor="home-contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
          >
            {labels.emailLabel} *
          </label>
          <input
            id="home-contact-email"
            type="email"
            name="email"
            required
            placeholder={labels.emailPlaceholder}
            className="w-full px-4 py-3 rounded-xl border border-forest/20 bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="home-contact-message"
          className="block text-xs font-bold uppercase tracking-wider text-forest-dark mb-1.5"
        >
          {labels.messageLabel} *
        </label>
        <textarea
          id="home-contact-message"
          name="message"
          required
          rows={4}
          placeholder={labels.messagePlaceholder}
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
            <span>{labels.sending}</span>
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            <span>{labels.submit}</span>
          </>
        )}
      </button>

      {result && (
        <p
          role="status"
          aria-live="polite"
          className={`flex items-center justify-center gap-2 text-sm font-semibold rounded-xl px-4 py-3 border ${
            status === 'success'
              ? 'bg-leaf/10 text-leaf-dark border-leaf/30'
              : 'bg-red-50 text-red-700 border-red-200'
          }`}
        >
          {status === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{result}</span>
        </p>
      )}
    </form>
  );
}
