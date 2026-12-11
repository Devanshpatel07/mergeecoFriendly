import React from 'react';

interface JsonLdProps {
  data: Record<string, unknown>;
}

/** Injects a Schema.org JSON-LD graph cleanly without repeating inline script boilerplate per page. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
