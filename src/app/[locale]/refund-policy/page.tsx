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
    path: '/refund-policy',
    title:
      locale === 'hi'
        ? 'रिफंड एवं रिटर्न नीति — मर्ज इको-फ्रेंडली प्रा. लि.'
        : 'Refund & Return Policy — Merge Eco-Friendly Pvt. Ltd.',
    description:
      'Clear cancellation, return, replacement, and refund rules for food-grade paper cups, Rosette handmade soaps, candles, and Jasmonite home decor.',
    keywords: [
      'merge eco friendly refund policy',
      'paper cup return replacement bhopal',
      'rosette return policy',
    ],
  });
}

export default function RefundPolicyPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'hi' ? 'hi' : 'en';

  return (
    <div className="py-12 md:py-20 bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          badge="Customer Care"
          title="Refund & Return Policy"
          subtitle="Clear rules for cancellations, damaged deliveries, replacements, and refunds across all Merge Eco-Friendly & Rosette products."
        />

        <div className="prose prose-forest max-w-none space-y-8 text-ink-light leading-relaxed bg-cream-light p-8 sm:p-12 rounded-3xl border border-forest/15 shadow-kraft">
          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              1. When You Can Request a Replacement or Refund
            </h2>
            <p>
              We check every batch carefully before it leaves our Bhopal unit. However, you can
              request a replacement batch, store credit, or refund if:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm mt-2">
              <li>Your order arrives with cartons damaged during delivery.</li>
              <li>You receive the wrong product, quantity, or size variant.</li>
              <li>A product has a clear manufacturing defect confirmed by our quality team.</li>
            </ul>
            <p className="mt-3 text-sm">
              Please report any issue within <strong>48 hours of delivery</strong> by sending clear
              unboxing photos and your order details on WhatsApp (+91 93037 44922) or email.
            </p>
          </section>

          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              2. Items That Cannot Be Returned or Cancelled
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>
                <strong>Hygiene Products (Paper Cups &amp; Handmade Soaps):</strong> Because paper
                cups contact food and handmade soaps are personal-care products, opened or used
                packs cannot be returned once delivered.
              </li>
              <li>
                <strong>Custom-Printed Paper Cups:</strong> Orders printed with your custom logo
                cannot be cancelled or refunded once printing on raw material has started.
              </li>
              <li>
                <strong>Natural Handmade Variations:</strong> Minor differences in colour marbling,
                texture, or aroma in small-batch Rosette soaps, candles, and Jasmonite art are
                natural and not treated as defects.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              3. How Replacements &amp; Refunds Are Handled
            </h2>
            <p>
              Once our team reviews your unboxing photos and confirms the issue, we will offer you a
              free replacement batch, a credit note on your next invoice, or a direct refund to
              your original UPI or bank payment method.
            </p>
          </section>

          <section>
            <h2 className="font-serif font-bold text-2xl text-forest-dark mb-3">
              4. Need Help With an Order?
            </h2>
            <div className="p-4 rounded-xl bg-cream border border-forest/15 text-sm space-y-1">
              <p>
                <strong>WhatsApp Support:</strong>{' '}
                <a
                  href="https://wa.me/919303744922"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest font-semibold underline"
                >
                  +91 93037 44922
                </a>
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a
                  href="mailto:mergeecofriendlypvt@gmail.com"
                  className="text-forest font-semibold underline"
                >
                  mergeecofriendlypvt@gmail.com
                </a>
              </p>
              <p>
                <strong>Address:</strong> Shop No. 362 B, E8, Trilanga, Shahpura, Bhopal, Madhya
                Pradesh, India
              </p>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Also see our{' '}
              <Link href={`/${locale}/terms`} className="text-forest font-semibold underline">
                Terms &amp; Conditions
              </Link>{' '}
              and{' '}
              <Link href={`/${locale}/privacy`} className="text-forest font-semibold underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
