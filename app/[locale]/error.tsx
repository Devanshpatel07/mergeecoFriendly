'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home } from 'lucide-react';

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Page render error:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-cream px-4 py-16">
      <div className="max-w-md w-full text-center p-8 sm:p-10 rounded-3xl bg-cream-light border-2 border-forest/20 shadow-kraft-lg space-y-6">
        <h2 className="font-serif font-black text-3xl text-forest-dark">
          Something went wrong
        </h2>
        <p className="text-sm sm:text-base text-ink leading-relaxed">
          We encountered a temporary loading issue while preparing this page. Please refresh or return home.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-cream bg-forest hover:bg-forest-dark shadow-sm transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/en"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border border-forest/25 shadow-sm transition-all"
          >
            <Home className="w-4 h-4 text-earth" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
