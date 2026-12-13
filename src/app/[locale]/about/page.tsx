import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/layout/JsonLd';
import { WomenSection } from '@/components/about/WomenSection';
import { buildPageMetadata, getAboutPageJsonLd, getBreadcrumbJsonLd } from '@/lib/seo';
import { Users, Leaf, Target, MapPin, ShieldCheck, Flame } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return buildPageMetadata({
    locale,
    path: '/about',
    title:
      locale === 'hi'
        ? 'हमारे बारे में — भोपाल में महिला-नेतृत्व वाला टिकाऊ विनिर्माण'
        : 'About Us — Women-Led Sustainable Manufacturing in Bhopal',
    description:
      locale === 'hi'
        ? 'मर्ज इको-फ्रेंडली प्रा. लि., हमारी भोपाल महिला-संचालित विनिर्माण इकाई, रोसेट हस्तशिल्प और पर्यावरण-अनुकूल उत्पादों की कहानी जानें।'
        : 'Learn about Merge Eco-Friendly Pvt. Ltd., our Bhopal women-led manufacturing unit story, Rosette artisan collective, and sustainable paper cup mission.',
    keywords:
      locale === 'hi'
        ? [
          'मर्ज इको-फ्रेंडली प्रा. लि. भोपाल',
          'महिला संचालित विनिर्माण इकाई',
          'रोसेट स्टूडियो भोपाल',
        ]
        : [
          'merge eco friendly pvt ltd bhopal',
          'women led manufacturing company bhopal',
          'rosette artisan studio madhya pradesh',
          'paper cup company trilanga shahpura',
        ],
  });
}

export default function AboutPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'hi' ? 'hi' : 'en';
  const isHi = locale === 'hi';
  const dict = getDictionary(locale);
  const aboutJsonLd = getAboutPageJsonLd(locale);
  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.nav.about, path: '/about' },
    ],
    locale
  );

  return (
    <div className="py-12 md:py-20 bg-cream">
      <JsonLd data={aboutJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
            { label: dict.nav.about },
          ]}
        />
        <SectionHeading
          as="h1"
          badge={isHi ? 'हमारी कहानी और उद्देश्य' : 'Our Story & Purpose'}
          title={dict.nav.about}
          subtitle={
            isHi
              ? 'भोपाल, मध्य प्रदेश में आधुनिक विनिर्माण और रोसेट (Rosette) हस्तशिल्प का संगम।'
              : 'Combining high-speed manufacturing precision with Rosette artisanal craftsmanship, rooted in Bhopal, Madhya Pradesh.'
          }
        />

        <div className="max-w-5xl mx-auto mb-20">
          <div className="rounded-3xl bg-cream-light border-2 border-forest/20 p-8 sm:p-12 lg:p-14 shadow-kraft-lg space-y-8">
            <div className="flex flex-col items-center text-center space-y-4">

              <h2 className="text-3xl sm:text-4xl font-serif font-black text-forest-dark leading-tight max-w-3xl">
                {isHi
                  ? 'पर्यावरण-अनुकूल (Eco-Friendly) विकल्प और रोसेट हस्तशिल्प'
                  : 'Pioneering Eco-Friendly Disposables & Rosette Artisan Care'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-forest/15">
              <div className="space-y-3">
                <h3 className="font-serif font-bold text-xl text-forest-dark">
                  {isHi ? 'हमारा संस्थापक उद्देश्य' : 'Our Founding Mission'}
                </h3>
                <p className="text-base text-ink leading-relaxed">
                  {isHi
                    ? 'मर्ज इको-फ्रेंडली प्रा. लि. की स्थापना दो मुख्य लक्ष्यों के साथ की गई: शहरी कैटरिंग और कैफे में भरोसेमंद पर्यावरण-अनुकूल पेपर कप प्रदान करना, तथा भोपाल की महिलाओं के लिए सम्मानजनक कौशल और आजीविका के अवसर तैयार करना।'
                    : 'Merge Eco-Friendly Pvt. Ltd. was founded to address two pressing challenges: replacing single-use waste across urban catering and cafés with dependable eco-friendly solutions, and building dignifying, skilled manufacturing livelihoods for women in Bhopal.'}
                </p>
                <p className="text-base text-ink leading-relaxed">
                  {isHi
                    ? 'बेहतरीन गुणवत्ता वाले पेपर कप, हस्तनिर्मित साबुन और प्राकृतिक शहद का निर्माण — साथ ही पारंपरिक फर्नीचर, हस्तशिल्प और वन उत्पादों के क्षेत्र में विस्तार की योजना।'
                    : 'Make quality paper cups, handmade soaps and natural honey - then grow into traditional furniture, handicrafts and forest products'}
                </p>
              </div>

              {/*vision */}
              <div className="space-y-3">
                <h3 className="font-serif font-bold text-xl text-forest-dark">
                  {isHi ? 'हमारा संस्थापक दृष्टिकोण' : 'Our Founding Vision'}
                </h3>
                <p className="text-base text-ink leading-relaxed">
                  {isHi
                    ? 'एक समावेशी पर्यावरण-अनुकूल उद्यम, जहाँ महिलाएँ और जनजातीय समुदाय अपने कौशल और पारंपरिक ज्ञान के माध्यम से आजीविका अर्जित करते हैं।'
                    : 'An inclusive eco-enterprise where women and tribal communities earn from their skills and traditional knowledge. '}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif font-bold text-xl text-forest-dark">
                  {isHi ? 'विनिर्माण इकाई एवं रोसेट स्टूडियो' : 'Manufacturing Unit & Rosette Studio'}
                </h3>
                <p className="text-base text-ink leading-relaxed">
                  {isHi
                    ? 'शाहपुरा, त्रिलंगा स्थित हमारी विनिर्माण इकाई में सटीक स्वचालित पेपर कप मशीनें संचालित होती हैं। साथ ही हमारे ब्रांड Rosette के अंतर्गत स्थानीय महिला कारीगर प्राकृतिक साबुन और सजावटी मोमबत्तियां हस्तनिर्मित करती हैं।'
                    : 'From our manufacturing unit in Trilanga, Shahpura, we operate automated paper cup forming machinery calibrated for leak-proof precision. Simultaneously, under our signature brand Rosette, our artisan collective empowers local women to handcraft natural soaps and decorative candles in Bhopal.'}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-forest/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-5 rounded-2xl bg-cream-warm border border-forest/15">
                <ShieldCheck className="w-6 h-6 text-earth mx-auto mb-2" />
                <span className="font-serif font-bold text-2xl text-forest-dark block">100%</span>
                <span className="text-xs font-medium text-ink">
                  {isHi ? 'पर्यावरण-अनुकूल फूड-ग्रेड मानक' : 'Food-Grade Eco-Friendly Standards'}
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-cream-warm border border-forest/15">
                <Flame className="w-6 h-6 text-forest mx-auto mb-2" />
                <span className="font-serif font-bold text-2xl text-forest-dark block">Rosette</span>
                <span className="text-xs font-medium text-ink">
                  {isHi ? 'मोमबत्तियां एवं प्राकृतिक साबुन' : 'Signature Candles & Herbal Soaps'}
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-cream-warm border border-forest/15">
                <Users className="w-6 h-6 text-earth mx-auto mb-2" />
                <span className="font-serif font-bold text-2xl text-forest-dark block">
                  {isHi ? 'महिला-नेतृत्व' : 'Women-Led'}
                </span>
                <span className="text-xs font-medium text-ink">
                  {isHi ? 'विनिर्माण इकाई एवं नेतृत्व' : 'Manufacturing Unit & Leadership'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark mb-8 text-center">
            {isHi ? 'हमारे मूल सिद्धांत' : 'Our Guiding Principles'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-cream-light border border-forest/15 shadow-kraft">
              <div className="w-12 h-12 rounded-2xl bg-forest/10 text-forest flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-forest-dark mb-2">
                {isHi ? 'पर्यावरण-अनुकूल स्थिरता' : 'Eco-Friendly Sustainability'}
              </h3>
              <p className="text-sm text-ink leading-relaxed">
                {isHi
                  ? 'प्रत्येक उत्पाद श्रेणी में पर्यावरण-अनुकूल प्रतिबद्धता — प्रमाणित रिसाइकिल योग्य पेपर और प्राकृतिक सामग्री।'
                  : 'Eco-friendly commitment across every product line. We prioritize certified recyclable virgin paper and responsible crafting.'}
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-cream-light border border-forest/15 shadow-kraft">
              <div className="w-12 h-12 rounded-2xl bg-earth/10 text-earth flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-forest-dark mb-2">
                {isHi ? 'महिला आर्थिक सशक्तिकरण' : "Women's Economic Agency"}
              </h3>
              <p className="text-sm text-ink leading-relaxed">
                {isHi
                  ? 'हमारी विनिर्माण इकाई में स्वचालित मशीनों का प्रशिक्षण, उचित वेतन और सुरक्षित कार्य संस्कृति प्रदान की जाती है।'
                  : 'We provide hands-on technical training on automated machinery inside our manufacturing unit, competitive living wages, and a supportive, safe workplace culture.'}
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-cream-light border border-forest/15 shadow-kraft">
              <div className="w-12 h-12 rounded-2xl bg-forest/10 text-forest-dark flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-forest-dark mb-2">
                {isHi ? 'बी2बी विश्वसनीयता' : 'B2B Reliability'}
              </h3>
              <p className="text-sm text-ink leading-relaxed">
                {isHi
                  ? 'कैटरिंग, हॉस्पिटैलिटी और रोसेट उपहार साझेदारों के लिए समय पर आपूर्ति, उच्च गुणवत्ता और पारदर्शी बिलिंग।'
                  : 'Consistent supply schedules, zero defect tolerance, and transparent billing for our catering, hospitality, and Rosette gifting partners.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <WomenSection locale={locale} dict={dict} />
    </div>
  );
}
