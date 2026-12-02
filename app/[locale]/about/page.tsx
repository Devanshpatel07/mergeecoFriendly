import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/SectionHeading';
import { WomenSection } from '@/components/WomenSection';
import { BulkOrderCTA } from '@/components/BulkOrderCTA';
import { Users, Leaf, Target, MapPin, ShieldCheck, Flame } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us — Women-Led Sustainable Manufacturing in Bhopal',
  description:
    'Learn about Merge Eco-Friendly Pvt. Ltd., our Bhopal women-led manufacturing unit story, Rosette soaps & candles, and vision for Zero Plastic sustainable livelihoods.',
};

export default function AboutPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'hi' ? 'hi' : 'en';
  const isHi = locale === 'hi';
  const dict = getDictionary(locale);

  return (
    <div className="py-12 md:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={isHi ? 'हमारी कहानी और उद्देश्य' : 'Our Story & Purpose'}
          title={dict.nav.about}
          subtitle={
            isHi
              ? 'भोपाल, मध्य प्रदेश में आधुनिक विनिर्माण और रोसेट (Rosette) हस्तशिल्प का संगम।'
              : 'Combining high-speed manufacturing precision with Rosette artisanal craftsmanship, rooted in Bhopal, Madhya Pradesh.'
          }
        />

        {/* Clean Text-Based About Us Narrative Section (Zero Photographs) */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="rounded-3xl bg-cream-light border-2 border-forest/20 p-8 sm:p-12 lg:p-14 shadow-kraft-lg space-y-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest/10 text-forest-dark text-xs font-bold uppercase tracking-wider border border-forest/15">
                <MapPin className="w-3.5 h-3.5 text-earth" />
                <span>
                  {isHi
                    ? 'मुख्यालय: भोपाल, मध्य प्रदेश, भारत'
                    : 'Headquartered in Bhopal, Madhya Pradesh, India'}
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-black text-forest-dark leading-tight max-w-3xl">
                {isHi
                  ? 'शून्य प्लास्टिक (Zero Plastic) विकल्प और रोसेट हस्तशिल्प'
                  : 'Pioneering Zero Plastic Disposables & Rosette Artisan Care'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-forest/15">
              <div className="space-y-3">
                <h4 className="font-serif font-bold text-xl text-forest-dark">
                  {isHi ? 'हमारा संस्थापक उद्देश्य' : 'Our Founding Mission'}
                </h4>
                <p className="text-base text-ink leading-relaxed">
                  {isHi
                    ? 'मर्ज इको-फ्रेंडली प्रा. लि. की स्थापना दो मुख्य लक्ष्यों के साथ की गई: शहरी कैटरिंग और कैफे में भरोसेमंद शून्य प्लास्टिक (Zero Plastic) पेपर कप प्रदान करना, तथा भोपाल की महिलाओं के लिए सम्मानजनक कौशल और आजीविका के अवसर तैयार करना।'
                    : 'Merge Eco-Friendly Pvt. Ltd. was founded to address two pressing challenges: replacing single-use waste across urban catering and cafés with dependable Zero Plastic solutions, and building dignifying, skilled manufacturing livelihoods for women in Bhopal.'}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-serif font-bold text-xl text-forest-dark">
                  {isHi ? 'विनिर्माण इकाई एवं रोसेट स्टूडियो' : 'Manufacturing Unit & Rosette Studio'}
                </h4>
                <p className="text-base text-ink leading-relaxed">
                  {isHi
                    ? 'शाहपुरा, त्रिलंगा स्थित हमारी विनिर्माण इकाई में सटीक स्वचालित पेपर कप मशीनें संचालित होती हैं। साथ ही हमारे ब्रांड Rosette के अंतर्गत स्थानीय महिला कारीगर प्राकृतिक साबुन और सजावटी मोमबत्तियां हस्तनिर्मित करती हैं।'
                    : 'From our manufacturing unit in Trilanga, Shahpura, we operate automated paper cup forming machinery calibrated for leak-proof precision. Simultaneously, under our signature brand Rosette, our artisan collective empowers local women to handcraft natural soaps and decorative candles in Bhopal.'}
                </p>
              </div>
            </div>

            {/* Structured Highlight Pillars */}
            <div className="pt-6 border-t border-forest/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-5 rounded-2xl bg-cream-warm border border-forest/15">
                <ShieldCheck className="w-6 h-6 text-earth mx-auto mb-2" />
                <span className="font-serif font-bold text-2xl text-forest-dark block">100%</span>
                <span className="text-xs font-medium text-ink">
                  {isHi ? 'शून्य प्लास्टिक फूड-ग्रेड मानक' : 'Food-Grade Zero Plastic Standards'}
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

        {/* Core Values */}
        <div className="mb-20">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark mb-8 text-center">
            {isHi ? 'हमारे मूल सिद्धांत' : 'Our Guiding Principles'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-cream-light border border-forest/15 shadow-kraft">
              <div className="w-12 h-12 rounded-2xl bg-forest/10 text-forest flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-xl text-forest-dark mb-2">
                {isHi ? 'शून्य प्लास्टिक स्थिरता' : 'Zero Plastic Sustainability'}
              </h4>
              <p className="text-sm text-ink leading-relaxed">
                {isHi
                  ? 'प्रत्येक उत्पाद श्रेणी में शून्य प्लास्टिक की प्रतिबद्धता — प्रमाणित रिसाइकिल योग्य पेपर और प्राकृतिक सामग्री।'
                  : 'Zero Plastic commitment across every product line. We prioritize certified recyclable virgin paper and responsible crafting.'}
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-cream-light border border-forest/15 shadow-kraft">
              <div className="w-12 h-12 rounded-2xl bg-earth/10 text-earth flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-xl text-forest-dark mb-2">
                {isHi ? 'महिला आर्थिक सशक्तिकरण' : "Women's Economic Agency"}
              </h4>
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
              <h4 className="font-serif font-bold text-xl text-forest-dark mb-2">
                {isHi ? 'बी2बी विश्वसनीयता' : 'B2B Reliability'}
              </h4>
              <p className="text-sm text-ink leading-relaxed">
                {isHi
                  ? 'कैटरिंग, हॉस्पिटैलिटी और रोसेट उपहार साझेदारों के लिए समय पर आपूर्ति, उच्च गुणवत्ता और पारदर्शी बिलिंग।'
                  : 'Consistent supply schedules, zero defect tolerance, and transparent billing for our catering, hospitality, and Rosette gifting partners.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bhopal Women Section (Text-Only, Zero Photos) */}
      <WomenSection locale={locale} dict={dict} />

      <div className="mt-16">
        <BulkOrderCTA locale={locale} dict={dict} />
      </div>
    </div>
  );
}
