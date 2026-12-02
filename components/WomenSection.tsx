import React from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import { Quote, Heart, MapPin } from 'lucide-react';
import teamData from '@/data/team.json';

interface WomenSectionProps {
  locale: string;
  dict: any;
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

        {/* Founder Note & Vision Card (Clean Text-Based Layout, No Photograph) */}
        <div className="mb-14 rounded-3xl bg-cream-warm border-2 border-forest/20 border-t-4 border-t-earth p-8 sm:p-10 lg:p-12 shadow-kraft-lg">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-forest/10 text-forest-dark text-xs font-bold uppercase tracking-wider">
                <Heart className="w-3.5 h-3.5 text-earth fill-earth" />
                <span>{dict.women.founderTitle}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream text-earth-dark text-xs font-semibold border border-earth/20">
                <MapPin className="w-3.5 h-3.5 text-earth" />
                <span>{founderNote.location}</span>
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-forest-dark leading-snug">
              {founderNote.title[lang] || founderNote.title.en}
            </h3>

            <p className="text-base sm:text-lg text-ink leading-relaxed">
              {founderNote.message[lang] || founderNote.message.en}
            </p>

            <div className="pt-2">
              <span className="font-serif font-bold text-forest-dark text-base">
                &mdash; {founderNote.name[lang] || founderNote.name.en}
              </span>
            </div>
          </div>
        </div>

        {/* Team Quotes Grid (Clean Text-Only Editorial Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {members.map((member) => (
            <div
              key={member.id}
              className="rounded-3xl bg-cream-light border border-forest/15 border-t-4 border-t-forest p-7 sm:p-8 shadow-kraft hover:shadow-kraft-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <Quote className="w-8 h-8 text-earth opacity-85 shrink-0" />
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-cream-warm text-forest-dark border border-forest/15">
                    {member.location}
                  </span>
                </div>
                <blockquote className="text-sm sm:text-base text-ink italic leading-relaxed mb-6">
                  &ldquo;{member.quote[lang] || member.quote.en}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-forest/10">
                <p className="font-serif font-bold text-lg text-forest-dark">
                  {member.name}
                </p>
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
