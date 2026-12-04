import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Instagram, ShieldCheck, Leaf, Heart } from 'lucide-react';
import { getInstagramProfileUrl } from '@/lib/instagram';

interface HeroProps {
  locale: string;
  dict: any;
}

interface HeroTile {
  slug: string;
  src: string;
  titleEn: string;
  titleHi: string;
  altEn: string;
  altHi: string;
}

const HERO_TILES: HeroTile[] = [
  {
    slug: 'rose-pillar-candle-blush-pink',
    src: '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-rose-pillar-candle-blush-pink-thumb.webp',
    titleEn: 'Rose Pillar Candle',
    titleHi: 'रोज़ पिलर मोमबत्ती',
    altEn: 'Rosette blush pink carved Rose Pillar Soy Candle handcrafted in Bhopal',
    altHi: 'भोपाल में हस्तनिर्मित रोसेट ब्लश पिंक रोज़ पिलर सोया मोमबत्ती',
  },
  {
    slug: 'starfish-trinket-tray',
    src: '/images/website-ready-images/06_Other_Website_Images/Jasmonite_Home_Decor/thumbnails-600x600/roshat-starfish-trinket-tray-thumb.webp',
    titleEn: 'Starfish Trinket Tray',
    titleHi: 'स्टारफिश ट्रिंकेट ट्रे',
    altEn: 'Rosette pastel speckled Jasmonite Starfish Trinket Tray home decor',
    altHi: 'रोसेट पेस्टल जैस्मोनाइट स्टारफिश ट्रिंकेट ट्रे होम डेकोर',
  },
  {
    slug: 'new-year-numbers-2027',
    src: '/images/website-ready-images/06_Other_Website_Images/Jasmonite_Home_Decor/thumbnails-600x600/roshat-new-year-numbers-2027-thumb.webp',
    titleEn: '2027 Number Platter',
    titleHi: '2027 नंबर थाली',
    altEn: 'Rosette handcrafted 2027 sculptural number platter for festive gifting',
    altHi: 'त्योहारों और उपहार के लिए रोसेट हस्तनिर्मित 2027 सजावटी नंबर सेट',
  },
  {
    slug: 'seashell-shaped-floral-candles',
    src: '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-seashell-shaped-floral-candles-thumb.webp',
    titleEn: 'Seashell Floral Candles',
    titleHi: 'सीप फूल मोमबत्तियां',
    altEn: 'Rosette coastal seashell-shaped floral soy wax candles',
    altHi: 'रोसेट सीप के आकार की फूलों वाली सोया वैक्स मोमबत्तियां',
  },
  {
    slug: 'round-bubble-decoration-tray',
    src: '/images/website-ready-images/06_Other_Website_Images/Jasmonite_Home_Decor/thumbnails-600x600/roshat-round-bubble-decoration-tray-thumb.webp',
    titleEn: 'Round Bubble Tray',
    titleHi: 'राउंड बबल ट्रे',
    altEn: 'Rosette cream spherical edge Round Bubble Jasmonite decoration tray',
    altHi: 'रोसेट गोल बबल किनारे वाली जैस्मोनाइट सजावटी ट्रे',
  },
  {
    slug: 'floral-candles-assorted',
    src: '/images/website-ready-images/02_Candle_Products/thumbnails-600x600/roshat-floral-candles-assorted-pastel-thumb.webp',
    titleEn: 'Assorted Floral Candles',
    titleHi: 'रंग-बिरंगी फूल मोमबत्तियां',
    altEn: 'Rosette assorted pastel floral handcrafted soy candles gift set',
    altHi: 'रोसेट रंग-बिरंगी फूलों वाली हस्तनिर्मित सोया मोमबत्तियां',
  },
];

export function Hero({ locale, dict }: HeroProps) {
  const isHi = locale === 'hi';

  return (
    <section
      className="relative overflow-hidden bg-cream py-12 md:py-16 lg:py-20 border-b border-forest/15"
      aria-label="Merge Eco-Friendly Hero Showcase"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-warm border border-forest/20 shadow-sm text-forest-dark text-xs sm:text-sm font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-earth" />
              <span>{dict.hero.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black text-forest-dark tracking-tight leading-[1.12]">
              {dict.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-ink leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {dict.hero.subtext}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1">
              <Link
                href={`/${locale}/products`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-cream bg-forest hover:bg-forest-dark shadow-kraft hover:shadow-kraft-lg hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <span>{dict.hero.shopBtn}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={getInstagramProfileUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-forest-dark bg-cream-warm hover:bg-forest/10 border-2 border-forest/20 shadow-sm hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <Instagram className="w-5 h-5 text-earth" />
                <span>{dict.hero.instaBtn}</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-5 border-t border-forest/15 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream-light border border-forest/15 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-forest shrink-0" />
                <span className="text-xs font-bold text-forest-dark leading-tight">{dict.hero.stats.cups}</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream-light border border-forest/15 shadow-sm">
                <Leaf className="w-5 h-5 text-earth shrink-0" />
                <span className="text-xs font-bold text-forest-dark leading-tight">{dict.hero.stats.plasticFree}</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream-light border border-forest/15 shadow-sm">
                <Heart className="w-5 h-5 text-earth shrink-0" />
                <span className="text-xs font-bold text-forest-dark leading-tight">{dict.hero.stats.local}</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream-light border border-forest/15 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-forest shrink-0" />
                <span className="text-xs font-bold text-forest-dark leading-tight">{dict.hero.stats.community}</span>
              </div>
            </div>
          </div>

          {/* Right Product Bento Grid: 2x3 mobile/tablet, 3x2 desktop */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {HERO_TILES.map((tile, idx) => (
                <Link
                  key={tile.slug}
                  href={`/${locale}/products/${tile.slug}`}
                  className="group relative aspect-square overflow-hidden rounded-2xl border border-forest/15 bg-cream-light shadow-sm hover:shadow-kraft transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  <Image
                    src={tile.src}
                    alt={isHi ? tile.altHi : tile.altEn}
                    width={600}
                    height={600}
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 42vw, 210px"
                    priority={idx < 3}
                    loading={idx >= 3 ? 'lazy' : undefined}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 py-2.5 pointer-events-none">
                    <span className="block text-[11px] sm:text-xs font-semibold text-cream line-clamp-1">
                      {isHi ? tile.titleHi : tile.titleEn}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
