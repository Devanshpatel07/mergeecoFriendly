import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ComingSoonBanner } from '@/components/catalog/ComingSoonBanner';
import { cn } from '@/lib/utils';

export interface ShowcaseTableRow {
  key: string;
  cells: string[];
}

export interface FactoryProductShowcaseSectionProps {
  id: string;
  altBackground?: boolean;
  badge: string;
  title: string;
  subtitle: string;
  card: {
    image: string | null;
    imageAlt: string;
    imageIsCutout?: boolean;
    statusPill?: string;
    bannerTitle?: string;
    bannerSubtitle?: string;
    bannerBadge?: string;
    icon: React.ElementType;
    eyebrow: string;
    heading: string;
    description: string;
    highlights?: string[];
    catalogHref?: string;
    catalogLabel?: string;
    whatsappUrl?: string;
    whatsappLabel?: string;
  };
  table: {
    heading: string;
    columns: { label: string; narrow?: boolean; nowrap?: boolean }[];
    rows: ShowcaseTableRow[];
  };
  callout: {
    title?: string;
    text: string;
    badges?: string[];
  };
}

/** Shared client-aligned 2-column product card + structured table section matching the Paper Cups showcase layout. */
export function FactoryProductShowcaseSection({
  id,
  altBackground = false,
  badge,
  title,
  subtitle,
  card,
  table,
  callout,
}: FactoryProductShowcaseSectionProps) {
  const Icon = card.icon;

  return (
    <section
      id={id}
      className={cn(
        'py-16 md:py-24 border-b border-forest/10',
        altBackground ? 'bg-cream-warm/40' : 'bg-cream'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading badge={badge} title={title} subtitle={subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Showcase Card */}
          <div className="lg:col-span-5 rounded-3xl bg-cream-light border border-forest/15 p-6 shadow-kraft space-y-5">
            {card.image ? (
              <div
                className={cn(
                  'relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-forest/10',
                  card.imageIsCutout
                    ? 'bg-[radial-gradient(circle_at_center,_#FAF6EE_35%,_#EAE2D3_100%)]'
                    : 'bg-cream-warm'
                )}
              >
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={card.imageIsCutout ? 'object-contain p-4' : 'object-cover'}
                />
                {card.statusPill && (
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cream/95 text-forest-dark border border-forest/15 shadow-sm">
                    {card.statusPill}
                  </span>
                )}
              </div>
            ) : (
              <div
                role="img"
                aria-label={card.imageAlt}
                className="rounded-2xl overflow-hidden border border-forest/10"
              >
                <ComingSoonBanner
                  title={card.bannerTitle || card.heading}
                  subtitle={card.bannerSubtitle}
                  badge={card.bannerBadge || card.statusPill}
                  icon="home"
                  ratio="4/3"
                />
              </div>
            )}

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-earth">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{card.eyebrow}</span>
              </div>

              <h3 className="font-serif font-bold text-xl text-forest-dark leading-snug">
                {card.heading}
              </h3>

              <p className="text-sm text-ink-muted leading-relaxed">{card.description}</p>

              {card.highlights && card.highlights.length > 0 && (
                <ul className="flex flex-wrap gap-2 pt-1">
                  {card.highlights.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-1 rounded-full bg-cream-warm text-xs font-semibold text-forest-dark border border-forest/15"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {(card.catalogHref || card.whatsappUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {card.catalogHref && card.catalogLabel && (
                    <Link
                      href={card.catalogHref}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-dark hover:text-earth-dark transition-colors"
                    >
                      <span>{card.catalogLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                  {card.whatsappUrl && card.whatsappLabel && (
                    <a
                      href={card.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-[#25D366] hover:bg-[#1EBE5D] shadow-sm transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{card.whatsappLabel}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Responsive Table & Summary Callout */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-forest-dark">
              {table.heading}
            </h3>

            <div className="overflow-x-auto rounded-2xl border border-forest/15 shadow-kraft">
              <table
                className={cn(
                  'w-full text-left border-collapse',
                  table.columns.length > 3 ? 'min-w-[460px]' : ''
                )}
              >
                <thead>
                  <tr className="bg-earth-dark text-white">
                    {table.columns.map((col) => (
                      <th
                        key={col.label}
                        scope="col"
                        className={cn(
                          'px-3 sm:px-6 py-3 sm:py-3.5 text-[11px] sm:text-sm font-bold uppercase tracking-wider',
                          col.narrow ? 'w-11 sm:w-16' : ''
                        )}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row) => (
                    <tr
                      key={row.key}
                      className="odd:bg-cream even:bg-cream-warm border-t border-forest/10 text-xs sm:text-sm text-ink"
                    >
                      {row.cells.map((cell, idx) => (
                        <td
                          key={`${row.key}-${idx}`}
                          className={cn(
                            'px-3 sm:px-6 py-3 sm:py-3.5',
                            idx < row.cells.length - 1
                              ? 'font-semibold text-forest-dark'
                              : 'text-ink-muted',
                            table.columns[idx]?.nowrap ? 'whitespace-nowrap' : ''
                          )}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-2xl bg-cream-warm border border-earth/25 px-4 sm:px-5 py-3.5 space-y-2.5">
              {callout.title && (
                <p className="text-xs font-bold uppercase tracking-wider text-earth-dark">
                  {callout.title}
                </p>
              )}
              <p className="text-sm font-medium text-forest-dark leading-relaxed">
                {callout.text}
              </p>
              {callout.badges && callout.badges.length > 0 && (
                <ul className="flex flex-wrap gap-2 pt-0.5">
                  {callout.badges.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-1 rounded-full bg-cream text-xs font-semibold text-forest-dark border border-forest/15"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
