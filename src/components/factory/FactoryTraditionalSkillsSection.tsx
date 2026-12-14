import React from 'react';
import { Users } from 'lucide-react';
import { FactoryProductShowcaseSection } from '@/components/factory/FactoryProductShowcaseSection';
import type { Dictionary } from '@/lib/i18n';

interface FactoryTraditionalSkillsSectionProps {
  locale: string;
  dict: Dictionary;
}

// Uses existing Merge Eco-Friendly women artisan team photo until dedicated Slide 5 chairs photo is added
const HANDICRAFTS_IMAGE_SRC: string | null = '/assets/images/factory/women-team.webp';

/** Slide 5 & Women's Production roadmap section matching the unified 2-column showcase design. */
export function FactoryTraditionalSkillsSection({
  locale,
  dict,
}: FactoryTraditionalSkillsSectionProps) {
  const isHi = locale === 'hi';
  const copy = dict.factorySections.communityShowcase;

  const highlights = isHi
    ? ['हस्तनिर्मित कारीगरी', 'पारंपरिक कौशल', 'महिला एवं जनजातीय आजीविका']
    : ['Artisan-made', 'Traditional skills', 'Women & tribal livelihoods'];

  const rows = isHi
    ? [
        {
          key: 'women-team',
          cells: [
            'महिला उत्पादन टीम',
            'निरंतर सक्रिय',
            'हमारी इकाई में उत्पादन कार्य महिलाएं संभालती हैं। कौशल प्रशिक्षण और नियमित आय।',
          ],
        },
        {
          key: 'honey',
          cells: [
            'प्राकृतिक वन शहद',
            'अगला चरण (चरण 2)',
            'स्पष्ट लेबल के साथ जनजातीय समुदायों द्वारा एकत्रित शुद्ध वन शहद।',
          ],
        },
        {
          key: 'handicrafts',
          cells: [
            'पारंपरिक कुर्सियाँ एवं शिल्प',
            'आगामी (चरण 3)',
            'महिलाओं और जनजातीय उत्पादकों के पारंपरिक कौशल से निर्मित कुर्सियाँ और हस्तशिल्प।',
          ],
        },
      ]
    : [
        {
          key: 'women-team',
          cells: [
            "Women's Production Roles",
            'Ongoing',
            'Women hold the production roles in our unit with skills training and a regular income.',
          ],
        },
        {
          key: 'honey',
          cells: [
            'Natural Forest Honey',
            'Next (Phase 2)',
            'Pure forest honey collected with tribal communities, packed with a clear label.',
          ],
        },
        {
          key: 'handicrafts',
          cells: [
            'Artisan Chairs & Handicrafts',
            'Later (Phase 3)',
            'Artisan-made chairs and handicrafts shaped with women and tribal producers.',
          ],
        },
      ];

  return (
    <FactoryProductShowcaseSection
      id="traditional-skills"
      badge={copy.badge}
      title={copy.title}
      subtitle={copy.subtitle}
      card={{
        image: HANDICRAFTS_IMAGE_SRC,
        imageAlt: isHi
          ? 'मर्ज इको-फ्रेंडली महिला उत्पादन टीम एवं सामुदायिक शिल्प पहल'
          : 'Merge Eco-Friendly women artisans behind handmade craft and community production',
        imageIsCutout: false,
        statusPill: isHi ? 'महिला नेतृत्व पहल' : 'Women-Led Craft',
        bannerTitle: isHi ? 'हस्तनिर्मित कुर्सियाँ एवं हस्तशिल्प' : 'Artisan Chairs & Handicrafts',
        bannerSubtitle: isHi
          ? 'महिलाओं और जनजातीय कारीगरों के साथ आगामी उत्पादन'
          : 'Photo coming soon • Phase 3 – Later',
        bannerBadge: isHi ? 'शीघ्र उपलब्ध • चरण 3' : 'Coming Soon • Phase 3 – Later',
        icon: Users,
        eyebrow: copy.cardEyebrow,
        heading: copy.cardHeading,
        description: copy.cardDesc,
        highlights,
      }}
      table={{
        heading: copy.tableHeading,
        columns: [
          { label: copy.colInitiative },
          { label: copy.colStage },
          { label: copy.colDetail },
        ],
        rows,
      }}
      callout={{
        title: copy.calloutTitle,
        text: copy.calloutText,
      }}
    />
  );
}
