'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { canNavigateBackInApp } from '@/lib/useMobileOverlayBack';

interface MobileBackButtonProps {
  fallbackHref: string;
}

/**
 * Mobile-first Back button rendered in subpage headers. Uses browser back when
 * an earlier in-app page exists and falls back to the parent route for direct visits.
 */
export function MobileBackButton({ fallbackHref }: MobileBackButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isHi = (pathname || '').startsWith('/hi');
  const label = isHi ? 'वापस' : 'Back';

  const handleBack = () => {
    if (canNavigateBackInApp()) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label={isHi ? 'पिछले पृष्ठ पर जाएं' : 'Go back to previous page'}
      className="md:hidden inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full bg-cream-light border border-forest/20 text-xs font-bold text-forest-dark shadow-sm active:scale-95 active:bg-forest/10 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
    >
      <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
