import React from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactForm } from '@/components/contact/ContactForm';
import { WHATSAPP_NUMBER, CONTACT_EMAIL } from '@/lib/whatsapp';
import type { Dictionary } from '@/lib/i18n';

interface HomeContactSectionProps {
  dict: Dictionary;
}

/** Direct inquiry / Web3Forms contact section mounted on the Home page. */
export function HomeContactSection({ dict }: HomeContactSectionProps) {
  const cf = dict.contactForm;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Merge Eco-Friendly! I would like to know more about your products.'
  )}`;

  return (
    <section
      id="contact-form"
      className="py-16 md:py-24 bg-cream-warm/40 border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading badge={cf.badge} title={cf.title} subtitle={cf.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <ContactForm dict={dict} />
          </div>

          <aside className="lg:col-span-5 rounded-3xl bg-cream border border-forest/15 p-6 sm:p-8 shadow-kraft space-y-6">
            <h3 className="font-serif font-bold text-2xl text-forest-dark border-b border-forest/10 pb-3">
              {dict.contact.title}
            </h3>

            <div className="space-y-4 text-sm text-ink-light">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-earth/10 text-earth flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-forest-dark">{dict.contact.addressTitle}</p>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mt-0.5">
                    {dict.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-forest/10 text-forest flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-forest-dark">{dict.contact.phoneTitle}</p>
                  <a
                    href="tel:+919303744922"
                    className="text-sm font-bold text-forest hover:underline"
                  >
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
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm font-bold text-forest hover:underline break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-bold text-cream bg-[#25D366] hover:bg-[#1EBE5D] shadow-md hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            >
              <MessageCircle className="w-5 h-5 fill-cream shrink-0" />
              <span>{dict.quote.openWhatsapp}</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
