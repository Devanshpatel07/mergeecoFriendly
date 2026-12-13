'use client';

import React, { useEffect, useRef } from 'react';

interface FactoryAutoPlayVideoProps {
  src: string;
  poster?: string;
  ariaLabel: string;
}

/** Client video wrapper ensuring muted autoplay works reliably across SSR hydration and browser policies. */
export function FactoryAutoPlayVideo({ src, poster, ariaLabel }: FactoryAutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const tryPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore autoplay restrictions if browser policy blocks unmuted playback
        });
      }
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay, { once: true });
    return () => {
      video.removeEventListener('canplay', tryPlay);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="auto"
      poster={poster}
      aria-label={ariaLabel}
      className="absolute inset-0 w-full h-full object-cover"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
