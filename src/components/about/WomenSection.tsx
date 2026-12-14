import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Quote, Heart, MapPin } from 'lucide-react';
import teamData from '@/data/team.json';
import type { Dictionary } from '@/lib/i18n';

interface WomenSectionProps {
  locale: string;
  dict: Dictionary;
}

export function WomenSection({ locale, dict }: WomenSectionProps) {
  const { founderNote, members } = teamData;
  const lang = (locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';

  return (
    <section className="py-16 md:py-24 bg-cream border-b border-forest/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={dict.women.badge}
          title={dict.women.title}
          subtitle={dict.women.subtitle}
        />

        {/* Team Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {members.map((member) => (
            <div
              key={member.id}
              className="rounded-3xl bg-cream-light border border-forest/15 border-t-4 border-t-forest p-7 sm:p-8 shadow-kraft hover:shadow-kraft-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <Quote className="w-8 h-8 text-earth opacity-85 shrink-0" aria-hidden="true" />
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-cream-warm text-forest-dark border border-forest/15">
                    {member.location}
                  </span>
                </div>
                <blockquote className="text-sm sm:text-base text-ink italic leading-relaxed mb-6">
                  &ldquo;{member.quote[lang] || member.quote.en}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-forest/10">
                <p className="font-serif font-bold text-lg text-forest-dark">{member.name}</p>
                <p className="text-xs text-earth-dark font-semibold mt-0.5">
                  {member.role[lang] || member.role.en}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
