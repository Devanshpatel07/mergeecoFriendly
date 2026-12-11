import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  Cog,
  CheckCircle2,
  ShieldCheck,
  PlayCircle,
  Layers,
  Factory,
  Flame,
  Camera,
} from 'lucide-react';
import type { Dictionary } from '@/lib/i18n';

interface FactoryGalleryProps {
  locale: string;
  dict: Dictionary;
}

const FACTORY_VIDEO_EMBED_URL = process.env.NEXT_PUBLIC_FACTORY_VIDEO_URL || '';

export function FactoryGallery({ locale, dict }: FactoryGalleryProps) {
  const isHi = locale === 'hi';

  const stations = [
    {
      icon: Cog,
      badge: isHi ? 'मुख्य फॉर्मिंग यूनिट' : 'Main Forming Unit',
      status: isHi ? 'फोटो जल्द उपलब्ध' : 'Unit Photo Soon',
      photoPending: true,
      title: isHi ? 'ऑटोमैटिक पेपर कप फॉर्मिंग' : 'Paper Cup Forming Unit',
      desc: isHi
        ? '250 मिली कप के किनारों की सटीक कर्लिंग और अल्ट्रासोनिक सीलिंग प्रणाली।'
        : 'Precision rim curling and ultrasonic seam-sealing calibrated for leak-proof 250 ml cups.',
    },
    {
      icon: Factory,
      badge: isHi ? 'भोपाल उत्पादन तल' : 'Bhopal Shopfloor',
      status: isHi ? 'फोटो जल्द उपलब्ध' : 'Unit Photo Soon',
      photoPending: true,
      title: isHi ? 'उच्च-क्षमता उत्पादन लाइन' : 'High-Capacity Shopfloor',
      desc: isHi
        ? 'कैटरिंग, ऑफिस और थोक ऑर्डर के लिए निरंतर फूड-ग्रेड पेपर कप निर्माण।'
        : 'Organized production lines delivering consistent batch output for catering and wholesale supply.',
    },
    {
      icon: Layers,
      badge: isHi ? 'सटीक डाई-कटिंग' : 'Die-Cut & Sizing',
      status: isHi ? 'फोटो जल्द उपलब्ध' : 'Unit Photo Soon',
      photoPending: true,
      title: isHi ? 'फूड-ग्रेड रील एवं ब्लैंक स्टेशन' : 'Paper Reel & Blank Prep',
      desc: isHi
        ? 'वर्जिन फूड-ग्रेड पेपर रील की स्वच्छ कटिंग और कस्टम प्रिंटिंग तैयारी।'
        : 'Virgin food-grade paperboard slitting and blank preparation under hygienic controls.',
    },
    {
      icon: Flame,
      badge: isHi ? 'रोसेट कारीगर स्टूडियो' : 'Rosette Collective',
      status: isHi ? 'महिला-संचालित' : 'Women-Led Studio',
      photoPending: false,
      title: isHi ? 'रोसेट मोमबत्ती एवं डेकोर स्टूडियो' : 'Rosette Artisan Studio',
      desc: isHi
        ? 'भोपाल की महिला कारीगरों द्वारा छोटे बैचों में हस्तनिर्मित सोया मोमबत्तियां और जैस्मोनाइट डेकोर।'
        : 'Small-batch hand-poured Rosette candles and sculpted Jasmonite home decor crafted by local women artisans.',
    },
  ];

  return (
    <section id="process" className="py-16 md:py-24 bg-cream-warm/40 border-b border-forest/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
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

        {/* 4 Unit & Studio Station Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {stations.map((item) => {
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
                      {item.photoPending ? (
                        <Camera className="w-3 h-3 text-earth shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3 text-leaf-dark shrink-0" />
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
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster="/assets/images/paper-cups/paper-cup-manufacturing.webp"
                    aria-label={dict.factory.videoTitle}
                    className="absolute inset-0 w-full h-full object-cover"
                  >
                    <source src="/assets/videos/mergeeco-friendly-video.mp4" type="video/mp4" />
                  </video>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
