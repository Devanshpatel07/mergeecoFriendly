import React from 'react';
import Link from 'next/link';
import { RefreshCw } from 'lucide-react';
import type { Dictionary } from '@/lib/i18n';

interface ProductPolicyNoteProps {
  locale: string;
  dict: Dictionary;
}

/** Shared Product & Refund Policy summary box rendered on every product detail page. */
export function ProductPolicyNote({ locale, dict }: ProductPolicyNoteProps) {
  const policy = dict.catalog.productPolicy;

  return (
    <div className="rounded-2xl bg-cream border border-forest/15 p-4 space-y-2 text-xs text-ink-muted">
      <div className="flex items-center gap-2 font-bold text-forest-dark text-xs uppercase tracking-wider">
        <RefreshCw className="w-3.5 h-3.5 text-earth shrink-0" />
        <span>{policy.title}</span>
      </div>
      <p className="leading-relaxed">{policy.summary}</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 font-semibold text-forest">
        <Link href={`/${locale}/refund-policy`} className="underline hover:text-forest-dark">
          {dict.footer.refundPolicy}
        </Link>
        <Link href={`/${locale}/privacy`} className="underline hover:text-forest-dark">
          {dict.footer.privacy}
        </Link>
        <Link href={`/${locale}/terms`} className="underline hover:text-forest-dark">
          {dict.footer.terms}
        </Link>
      </div>
    </div>
  );
}
