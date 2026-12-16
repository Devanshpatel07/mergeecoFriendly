import React from 'react';
import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/layout/JsonLd';
import { QuoteForm } from '@/components/contact/QuoteForm';
import { ContactForm } from '@/components/contact/ContactForm';
import { buildPageMetadata, getBreadcrumbJsonLd, getContactPageJsonLd } from '@/lib/seo';
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Youtube } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import { getInstagramProfileUrl, getYouTubeUrl } from '@/lib/instagram';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return buildPageMetadata({
    locale,
    path: '/contact',
    title:
      locale === 'hi'
        ? 'संपर्क करें — ऑर्डर एवं थोक पूछताछ | भोपाल'
        : 'Contact Us — Orders & Wholesale Inquiries | Bhopal',
    description:
      locale === 'hi'
        ? 'भोपाल स्थित मर्ज इको-फ्रेंडली प्रा. लि. से जुड़ें। पेपर कप, रोसेट मोमबत्तियां और होम डेकोर के थोक कोटेशन के लिए अनुरोध करें या व्हाट्सएप पर चैट करें।'
        : 'Connect with Merge Eco-Friendly Pvt. Ltd. in Bhopal. Request wholesale quotes for 250 ml paper cups, Rosette candles and home decor, or chat directly on WhatsApp.',
    keywords:
      locale === 'hi'
        ? ['मर्ज इको-फ्रेंडली संपर्क भोपाल', 'पेपर कप थोक कोटेशन', 'त्रिलंगा शाहपुरा भोपाल पता']
        : [
            'contact merge eco friendly bhopal',
            'wholesale paper cup quote madhya pradesh',
            'rosette candles order india',
            'paper cup supplier phone bhopal',
          ],
  });
}

export default function ContactPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'hi' ? 'hi' : 'en';
  const isHi = locale === 'hi';
  const dict = getDictionary(locale);
  const contactJsonLd = getContactPageJsonLd(locale);
  const breadcrumbJsonLd = getBreadcrumbJsonLd(
    [
      { name: dict.catalog.breadcrumbs.home, path: '' },
      { name: dict.nav.contact, path: '/contact' },
    ],
    locale
  );

  return (
    <div className="bg-cream">
      <JsonLd data={contactJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: dict.catalog.breadcrumbs.home, href: `/${locale}` },
              { label: dict.nav.contact },
            ]}
          />
          <SectionHeading
            as="h1"
            badge={isHi ? 'सीधी पूछताछ' : 'Direct Inquiries'}
            title={dict.nav.contact}
            subtitle={
              isHi
                ? 'थोक कोटेशन, कस्टम पेपर कप प्रिंटिंग और भोपाल डिलीवरी समय के लिए संपर्क करें।'
                : 'Reach out for wholesale quotes, customized paper cup printing, or local Bhopal delivery schedules.'
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <QuoteForm dict={dict} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-cream-light border border-forest/15 p-6 sm:p-8 shadow-kraft space-y-6">
              <h2 className="font-serif font-bold text-2xl text-forest-dark border-b border-forest/10 pb-3">
                {dict.contact.title}
              </h2>

              <div className="space-y-4 text-sm text-ink-light">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-earth/10 text-earth flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-dark">{dict.contact.addressTitle}</p>
                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mt-0.5">
                      Shop No. 362 B, E8, Trilanga, Shahpura, Bhopal, Madhya Pradesh, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-forest/10 text-forest flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-dark">{dict.contact.phoneTitle}</p>
                    <a href="tel:+919303744922" className="text-sm font-bold text-forest hover:underline">
                      +91 93037 44922
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-forest/10 text-forest flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-dark">{dict.contact.emailTitle}</p>
                    <a href="mailto:mergeecofriendlypvt@gmail.com" className="text-sm text-forest hover:underline">
                      mergeecofriendlypvt@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-earth/10 text-earth flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-dark">{dict.contact.hoursTitle}</p>
                    <p className="text-xs sm:text-sm text-ink-muted">
                      Monday - Sunday, 10:00 AM - 8:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-forest/10">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Hello Merge Eco-Friendly! I am looking for information on your products.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-sm transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-cream" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <span className="text-xs text-ink-muted font-medium">Follow us:</span>
                <a
                  href={getInstagramProfileUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-cream-warm border border-forest/15 hover:bg-forest hover:text-cream text-forest transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4 text-earth" />
                </a>
                <a
                  href={getYouTubeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-cream-warm border border-forest/15 hover:bg-forest hover:text-cream text-forest transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4 text-earth" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-forest/15 shadow-kraft h-72 relative bg-cream-warm">
              <iframe
                className="w-full h-full border-0"
                src="https://maps.google.com/maps?q=Shop+No+362+B+E8+Trilanga+Shahpura+Bhopal+Madhya+Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
                title="Merge Eco-Friendly Bhopal Location"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>
        </div>
      </section>

      <section
        id="contact-form"
        className="py-12 md:py-20 bg-cream-warm/40 border-t border-forest/10"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={dict.contactForm.badge}
            title={dict.contactForm.title}
            subtitle={dict.contactForm.subtitle}
          />
          <ContactForm dict={dict} />
        </div>
      </section>
    </div>
  );
}
