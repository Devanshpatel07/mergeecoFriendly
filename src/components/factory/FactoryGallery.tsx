import React from 'react';
import Image from 'next/image';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FactoryAutoPlayVideo } from '@/components/factory/FactoryAutoPlayVideo';
import {
  Home,
  BadgeCheck,
  Star,
  Users,
  CheckCircle2,
  Clock,
  ShieldCheck,
  PlayCircle,
} from 'lucide-react';
import type { Dictionary } from '@/lib/i18n';

interface FactoryGalleryProps {
  locale: string;
  dict: Dictionary;
}

const FACTORY_VIDEO_EMBED_URL = process.env.NEXT_PUBLIC_FACTORY_VIDEO_URL || '';

export function FactoryGallery({ locale, dict }: FactoryGalleryProps) {
  const isHi = locale === 'hi';

  const businesses = [
    {
      icon: Home,
      badge: isHi ? 'पेपर कप' : 'Paper Cups',
      status: isHi ? '01 · सक्रिय' : '01 · Live',
      isLive: true,
      title: isHi ? 'विश्वसनीय कप आपूर्ति' : 'Reliable cup supply',
      desc: isHi
        ? 'छोटे व्यवसायों के ऑर्डर के अनुसार 35 मिली से 250 मिली तक क्राफ्ट पेपर कप।'
        : 'Kraft paper cups, 35 ml to 250 ml, in the quantities small businesses order.',
      extra: dict.factorySections.cupsExtra,
    },
    {
      icon: BadgeCheck,
      badge: isHi ? 'हस्तनिर्मित साबुन' : 'Handmade Soaps',
      status: isHi ? '02 · अगला चरण' : '02 · Next',
      isLive: false,
      title: isHi ? 'शुद्ध हस्तनिर्मित साबुन' : 'Honest handmade soap',
      desc: isHi
        ? 'सौम्या सुंदर साबुन, जिसमें हर प्राकृतिक सामग्री स्पष्ट रूप से लिखी हो।'
        : 'Somya Sundar soaps with every natural ingredient clearly listed.',
      extra: dict.factorySections.soapsExtra,
    },
    {
      icon: Star,
      badge: isHi ? 'प्राकृतिक शहद' : 'Natural Honey',
      status: isHi ? '03 · अगला चरण' : '03 · Next',
      isLive: false,
      title: isHi ? 'प्राकृतिक शहद' : 'Natural honey',
      desc: isHi
        ? 'स्पष्ट लेबल के साथ जनजातीय समुदायों द्वारा एकत्रित शुद्ध वन शहद।'
        : 'Pure forest honey collected with tribal communities, with a clear label.',
    },
    {
      icon: Users,
      badge: isHi ? 'जनजातीय शिल्प' : 'Tribal Crafts',
      status: isHi ? '04 · आगामी' : '04 · Later',
      isLive: false,
      title: isHi ? 'जनजातीय शिल्प बाज़ार' : 'Tribal craft market',
      desc: isHi
        ? 'महिलाओं और जनजातीय उत्पादकों के साथ बनाई गई पारंपरिक कुर्सियाँ और हस्तशिल्प।'
        : 'Traditional chairs and handicrafts made with women and tribal producers.',
    },
  ];

  const manufacturingPhotos = [
    {
      id: 'women-soap-table',
      src: '/assets/images/factory/women-making-soap.webp',
      alt: 'Women artisans preparing handmade soap',
      caption: isHi ? 'कार्य तालिका पर हस्तनिर्मित साबुन बनाती महिला कारीगर' : 'Women artisans preparing handmade soap',
    },
    {
      id: 'women-team',
      src: '/assets/images/factory/women-team.webp',
      alt: 'Merge Eco-Friendly women team',
      caption: isHi ? 'रंग-बिरंगी साड़ियों में मर्ज इको-फ्रेंडली महिला टीम' : 'Merge Eco-Friendly women team',
    },
  ];

  return (
    <section id="process" className="pt-8 pb-16 md:pt-12 md:pb-24 bg-cream-warm/40 border-b border-forest/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          badge={dict.factory.badge}
          title={dict.factory.title}
          subtitle={dict.factory.subtitle}
        />

        {/* 4-Stage Process Flow Ribbon */}
        <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-cream border border-forest/20 shadow-sm">
          <h3 className="text-center font-serif font-bold text-xl sm:text-2xl text-forest-dark mb-6">
            {dict.factory.processTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(['1', '2', '3', '4'] as const).map((num) => {
              const step = dict.factory.steps[num];
              return (
                <div
                  key={num}
                  className="relative flex flex-col p-4 rounded-2xl bg-cream-warm border border-forest/10"
                >
                  <div className="w-8 h-8 rounded-full bg-forest text-cream font-bold flex items-center justify-center text-sm mb-3">
                    {num}
                  </div>
                  <h4 className="font-serif font-bold text-base text-forest-dark mb-1">
                    {step.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Connected Business Lines Cards (01 - 04) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {businesses.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-cream border border-forest/15 p-6 shadow-kraft hover:shadow-kraft-lg hover:-translate-y-1 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-2xl bg-forest text-cream flex items-center justify-center shadow-sm shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cream-warm text-forest-dark border border-forest/15">
                      {item.isLive ? (
                        <CheckCircle2 className="w-3 h-3 text-leaf-dark shrink-0" />
                      ) : (
                        <Clock className="w-3 h-3 text-earth shrink-0" />
                      )}
                      {item.status}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-earth block mb-1">
                      {item.badge}
                    </span>
                    <h4 className="font-serif font-bold text-lg text-forest-dark leading-snug mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                    {'extra' in item && item.extra && (
                      <p className="text-xs font-medium text-forest-dark leading-relaxed mt-2.5 pt-2.5 border-t border-forest/10">
                        {item.extra}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Factory Video Embed Slot */}
        <div className="rounded-3xl bg-forest-deep text-cream p-6 sm:p-10 lg:p-12 shadow-2xl border-4 border-forest">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream/10 text-leaf-light text-xs font-bold uppercase tracking-wider">
                <PlayCircle className="w-4 h-4 text-earth-light" />
                <span>{isHi ? 'भोपाल विनिर्माण इकाई' : 'Bhopal Manufacturing Unit'}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream">
                {dict.factory.videoTitle}
              </h3>
              <p className="text-sm text-cream/85 leading-relaxed">
                {dict.factory.videoDesc}{' '}
                {isHi
                  ? 'हमारी हाई-स्पीड पेपर कप मशीनों, स्वच्छ पैकिंग और रोसेट स्टूडियो की झलक देखें।'
                  : 'Take a tour of our high-speed paper cup machines, hygienic packing bays, and Rosette artisan studio.'}
              </p>
              <div className="pt-2 flex flex-col gap-2 text-xs text-cream/80">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-earth-light shrink-0" />
                  <span>Shop No. 362 B, E8, Trilanga, Shahpura, Bhopal</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-earth-light shrink-0" />
                  <span>ISO 9001:2015 &amp; Food-Grade Hygiene Compliance</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                role="region"
                aria-label="Merge Eco-Friendly Manufacturing Unit Video Tour"
                className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg border-2 border-cream/20 bg-black/40"
              >
                {FACTORY_VIDEO_EMBED_URL ? (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={FACTORY_VIDEO_EMBED_URL}
                    title="Merge Eco-Friendly Manufacturing Unit Video Tour"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <FactoryAutoPlayVideo
                    src="/assets/videos/mergeeco-friendly-video.mp4"
                    poster="/assets/images/paper-cups/paper-cup-manufacturing.webp"
                    ariaLabel={dict.factory.videoTitle}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Slide 7 - Women Artisans & Team Photos Row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {manufacturingPhotos.map((photo) => (
            <figure
              key={photo.id}
              className="rounded-2xl bg-cream border border-forest/15 overflow-hidden shadow-kraft-lg flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-warm">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs sm:text-sm font-medium text-forest-dark text-center bg-cream-warm/70 border-t border-forest/10">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
