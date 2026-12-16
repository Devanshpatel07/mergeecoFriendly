import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  return buildPageMetadata({
    locale,
    path: '/terms',
    title:
      locale === 'hi'
        ? 'नियम एवं शर्तें — मर्ज इको-फ्रेंडली प्रा. लि.'
        : 'Terms & Conditions — Merge Eco-Friendly Pvt. Ltd.',
    description:
      'Simple ordering, product specifications, payments, shipping, return, and refund terms for Merge Eco-Friendly & Rosette products in Bhopal, India.',
    keywords: ['merge eco friendly terms and conditions', 'paper cup wholesale terms bhopal'],
  });
}

export default function TermsPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'hi' ? 'hi' : 'en';

  return (
    <div className="py-12 md:py-20 bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          badge="Customer Terms"
          title="Terms & Conditions"
          subtitle="Simple and clear terms for placing orders, payments, delivery, returns, and refunds."
        />

        <div className="prose prose-forest max-w-none space-y-8 text-ink-light leading-relaxed bg-cream-light p-8 sm:p-12 rounded-3xl border border-forest/15 shadow-kraft">
          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              These simple Terms apply whenever you request a quote or place an order with Merge
              Eco-Friendly Pvt. Ltd. — whether on our website, on WhatsApp, by phone, or directly
              at our Bhopal unit. When you confirm an order with us, you agree to follow these
              terms.
            </p>
          </section>

          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              2. Products &amp; Specifications
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-ink">
              <li>
                <strong>Paper Cups (250 ml):</strong> Made from food-grade virgin paperboard that is
                safe for hot and cold drinks (up to 95°C). Cup size (92mm height, 75mm top, 53mm
                bottom) may vary slightly by ±2% during normal production.
              </li>
              <li>
                <strong>Custom Printed Cups:</strong> If you want your logo printed on cups, please
                share a clear design file (AI, EPS, or PDF) and confirm at least 10,000 units. We
                start printing only after you approve the final design in writing.
              </li>
              <li>
                <strong>Rosette Handmade Soaps, Candles &amp; Jasmonite Art:</strong> All our Rosette
                handmade soaps, candles, and Jasmonite art pieces (trinket trays, platters, holders,
                and decor accents) are made by hand in small batches in Bhopal. Because each item is
                crafted individually, small natural differences in colour, marbling, texture, aroma
                strength, or hand-cut soap weight (approx. 100g ±5%) are completely normal.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              3. Pricing &amp; Quotes
            </h2>
            <p>
              All prices shared on our website or over WhatsApp are in Indian Rupees (INR). Custom
              price quotes remain valid for 14 days from the date we send them. Applicable GST is
              added separately unless your invoice already states that GST is included.
            </p>
          </section>

          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              4. Payment Methods
            </h2>
            <p>
              You can pay easily using UPI (Google Pay, PhonePe, Paytm, BHIM), bank transfer
              (NEFT/RTGS), or approved cards.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
              <li>
                <strong>Standard Orders:</strong> Full (100%) payment is required before we ship your
                order.
              </li>
              <li>
                <strong>Custom-Printed Orders:</strong> Pay 50% advance when you approve your cup
                design, and the remaining 50% before final dispatch.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              5. Shipping, Delivery &amp; Damaged Packages
            </h2>
            <p>
              We deliver locally across Bhopal via local transport or courier, and ship across
              India through trusted freight carriers. Every order is packed in moisture-sealed
              cartons, so please check your boxes as soon as they arrive. If anything is damaged on
              arrival, send clear unboxing photos to our WhatsApp (+91 93037 44922) within 48 hours
              of delivery so we can help you quickly.
            </p>
          </section>

          <section id="returns-refunds">
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              6. Cancellations, Returns &amp; Refund Policy
            </h2>
            <p>
              For food hygiene and personal-care safety, opened or used paper cups and handmade soaps
              cannot be returned. Custom-printed cup orders also cannot be cancelled once printing
              has started. If any item arrives damaged or has a verified manufacturing defect
              reported within 48 hours, we will gladly arrange a replacement batch, store credit, or
              refund. You can read full details on our{' '}
              <Link
                href={`/${locale}/refund-policy`}
                className="text-forest font-semibold underline hover:text-forest-dark"
              >
                Refund Policy
              </Link>{' '}
              page, or review how we protect your contact details in our{' '}
              <Link
                href={`/${locale}/privacy`}
                className="text-forest font-semibold underline hover:text-forest-dark"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              7. Law &amp; Jurisdiction
            </h2>
            <p>
              All orders are governed by the laws of India. Any dispute related to your order will
              be handled exclusively in the courts of <strong>Bhopal, Madhya Pradesh, India</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
