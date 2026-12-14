import React from 'react';
import { Coffee } from 'lucide-react';
import { FactoryProductShowcaseSection } from '@/components/factory/FactoryProductShowcaseSection';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

interface FactoryPaperCupsSectionProps {
  locale: string;
}

/** Paper Cups manufacturing showcase with responsive "Who buys cups" buyer-segment table. */
export function FactoryPaperCupsSection({ locale }: FactoryPaperCupsSectionProps) {
  const isHi = locale === 'hi';

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi, I am interested in Food-Grade Paper Cups'
  )}`;

  const rows = isHi
    ? [
        { key: '1', cells: ['1', 'चाय स्टॉल', 'कप'] },
        { key: '2', cells: ['2', 'कैफे और रेस्तरां', 'कप'] },
        { key: '3', cells: ['3', 'केटरर्स और इवेंट्स', 'कप'] },
        { key: '4', cells: ['4', 'रिटेलर और होलसेलर्स', 'सभी उत्पाद श्रेणियां'] },
        { key: '5', cells: ['5', 'साबुन और शहद खरीदार', 'साबुन, शहद'] },
      ]
    : [
        { key: '1', cells: ['1', 'Tea stalls', 'Cups'] },
        { key: '2', cells: ['2', 'Cafés & restaurants', 'Cups'] },
        { key: '3', cells: ['3', 'Caterers & events', 'Cups'] },
        { key: '4', cells: ['4', 'Retailers & wholesalers', 'All lines'] },
        { key: '5', cells: ['5', 'Soap & honey buyers', 'Soap, honey'] },
      ];

  return (
    <FactoryProductShowcaseSection
      id="paper-cups-section"
      altBackground
      badge={isHi ? 'पेपर कप निर्माण' : 'Paper Cups Manufacturing'}
      title={isHi ? 'पेपर कप उत्पादन एवं प्रमुख खरीदार' : 'Paper Cups & Who Buys Them'}
      subtitle={
        isHi
          ? 'भोपाल और आसपास के बाज़ारों में चाय स्टॉल, कैफे और केटरर्स के लिए स्वच्छ फूड-ग्रेड पेपर कप।'
          : 'Hygienic virgin food-grade paper cups manufactured in Bhopal for daily commercial beverage buyers.'
      }
      card={{
        image: '/assets/images/paper-cups/paper-cup-250ml.webp',
        imageAlt: isHi
          ? 'भोपाल इकाई में निर्मित 250 मिली फूड-ग्रेड क्राफ्ट पेपर कप'
          : '250 ml food-grade craft paper cups produced at Merge Eco-Friendly',
        statusPill: isHi ? '01 · सक्रिय' : 'Live Production',
        icon: Coffee,
        eyebrow: isHi ? 'फ्लैगशिप उत्पाद लाइन' : 'Primary Production Line',
        heading: isHi ? 'फूड-ग्रेड पेपर कप (150 - 350 मिली)' : 'Food-Grade Paper Cups (150 - 350 ml)',
        description: isHi
          ? 'गर्म चाय और कॉफी के लिए अल्ट्रासोनिक सीलिंग के साथ विश्वसनीय दैनिक आपूर्ति।'
          : 'Ultrasonic bottom-sealing and crisp rim curling engineered for hot tea, coffee, and event service.',
        catalogHref: `/${locale}/products/paper-cups`,
        catalogLabel: isHi ? 'पेपर कप कैटलॉग देखें' : 'View Paper Cups Catalog',
        whatsappUrl,
        whatsappLabel: isHi ? 'व्हाट्सएप पर पूछताछ करें' : 'Enquire on WhatsApp',
      }}
      table={{
        heading: isHi ? 'कप कौन खरीदता है (ग्राहक वर्ग)' : 'Who Buys Cups',
        columns: [
          { label: isHi ? 'क्र.' : 'No.', narrow: true },
          { label: isHi ? 'ग्राहक वर्ग' : 'Customer segment' },
          { label: isHi ? 'उत्पाद' : 'Product' },
        ],
        rows,
      }}
      callout={{
        text: isHi
          ? 'आदर्श ग्राहक: भोपाल का एक व्यस्त चाय स्टॉल या कैफे जो हर सप्ताह कप खरीदता है।'
          : 'Ideal customer: a busy Bhopal tea stall or café that buys cups every week.',
      }}
    />
  );
}
