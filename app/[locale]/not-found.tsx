import React from 'react';
import Link from 'next/link';
import { Home, ShoppingBag } from 'lucide-react';

export default function LocaleNotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-cream px-4 py-16">
      <div className="max-w-md w-full text-center p-8 sm:p-10 rounded-3xl bg-cream-light border-2 border-forest/20 shadow-kraft-lg space-y-6">
        <h1 className="font-serif font-black text-4xl sm:text-5xl text-forest-dark">
          404
        </h1>
        <h2 className="font-serif font-bold text-xl text-forest-dark">
          Product or Page Not Found
        </h2>
        <p className="text-sm text-ink leading-relaxed">
          The page or product you requested could not be found. Browse our latest handcrafted collections below.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/en"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-cream bg-forest hover:bg-forest-dark shadow-sm transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <Link
            href="/en/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border border-forest/25 shadow-sm transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-earth" />
            <span>All Products</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
