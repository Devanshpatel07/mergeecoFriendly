'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-[#FAF6EE] text-black p-6">
        <div className="max-w-md w-full text-center p-8 rounded-3xl bg-[#FFFDF9] border-2 border-[#7E47C2]/25 shadow-lg space-y-5">
          <h1 className="font-serif font-bold text-3xl text-[#5A279B]">
            Application Refresh Needed
          </h1>
          <p className="text-sm text-black leading-relaxed">
            A temporary page error occurred. Click below to reload the view cleanly.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3 rounded-full text-sm font-bold text-[#FAF6EE] bg-[#7E47C2] hover:bg-[#5A279B] transition-colors"
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
