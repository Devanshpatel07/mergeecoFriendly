'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const NAV_COUNT_STORAGE_KEY = 'merge_in_app_nav_count';

interface UseMobileOverlayBackOptions {
  isOpen: boolean;
  onClose: () => void;
  overlayId: string;
}

/**
 * Tracks browser history for mobile overlays (menu / cart drawer) so pressing
 * the phone's hardware or browser Back button closes the overlay instead of
 * leaving the current page.
 */
export function useMobileOverlayBack({
  isOpen,
  onClose,
  overlayId,
}: UseMobileOverlayBackOptions) {
  const router = useRouter();
  const hasEntryRef = useRef(false);
  const pendingHrefRef = useRef<string | null>(null);
  const isOpenRef = useRef(isOpen);
  const onCloseRef = useRef(onClose);

  isOpenRef.current = isOpen;
  onCloseRef.current = onClose;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (isOpen && !hasEntryRef.current) {
      window.history.pushState(
        { ...(window.history.state || {}), __mergeOverlay: overlayId },
        ''
      );
      hasEntryRef.current = true;
    } else if (!isOpen && hasEntryRef.current) {
      // Closed externally (e.g. route change from header toggle); clear guard flag.
      hasEntryRef.current = false;
      pendingHrefRef.current = null;
      if (window.history.state?.__mergeOverlay === overlayId) {
        const nextState = { ...window.history.state };
        delete nextState.__mergeOverlay;
        window.history.replaceState(nextState, '');
      }
    }
  }, [isOpen, overlayId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = () => {
      if (!hasEntryRef.current) return;
      hasEntryRef.current = false;
      const targetHref = pendingHrefRef.current;
      pendingHrefRef.current = null;

      if (isOpenRef.current) {
        onCloseRef.current();
      }
      if (targetHref) {
        // Defer navigation past Next.js's synchronous popstate listener so it doesn't clobber the route push.
        window.setTimeout(() => {
          router.push(targetHref);
        }, 25);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [router]);

  const requestClose = useCallback(
    (nextHref?: string) => {
      if (typeof window !== 'undefined' && hasEntryRef.current) {
        pendingHrefRef.current = nextHref ?? null;
        window.history.back();
        return;
      }

      onCloseRef.current();
      if (nextHref) {
        router.push(nextHref);
      }
    },
    [router]
  );

  return { requestClose };
}

/** Records a client-side route visit so subpage Back buttons know whether history is in-app. */
export function recordInAppNavigation(): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.sessionStorage.getItem(NAV_COUNT_STORAGE_KEY);
    const prev = raw ? parseInt(raw, 10) : 0;
    const next = Number.isNaN(prev) ? 1 : prev + 1;
    window.sessionStorage.setItem(NAV_COUNT_STORAGE_KEY, String(next));
  } catch {
    // Ignore storage restriction errors
  }
}

/** True when browser history holds an earlier page on this same site. */
export function canNavigateBackInApp(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.sessionStorage.getItem(NAV_COUNT_STORAGE_KEY);
    const navCount = raw ? parseInt(raw, 10) : 0;
    if (!Number.isNaN(navCount) && navCount > 1) return true;
  } catch {
    // Ignore storage restriction errors
  }
  return Boolean(
    document.referrer && document.referrer.startsWith(window.location.origin)
  );
}

/** Returns true for standard unmodified left-clicks on an anchor so modifier-clicks keep native tab behavior. */
export function isPlainLeftClick(event: React.MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}
