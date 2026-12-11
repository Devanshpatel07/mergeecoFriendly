'use client';

import React from 'react';
import '@/styles/variables.css';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-[var(--color-cream)] text-[var(--color-ink)] p-6">
        <div className="max-w-md w-full text-center p-8 rounded-3xl bg-[var(--color-cream-light)] border-2 border-[var(--color-forest)]/25 shadow-lg space-y-5">
          <h1 className="font-serif font-bold text-3xl text-[var(--color-forest-dark)]">
            Application Refresh Needed
          </h1>
          <p className="text-sm text-[var(--color-ink)] leading-relaxed">
            A temporary page error occurred. Click below to reload the view cleanly.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3 rounded-full text-sm font-bold text-[var(--color-cream)] bg-[var(--color-forest)] hover:bg-[var(--color-forest-dark)] transition-colors"
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
