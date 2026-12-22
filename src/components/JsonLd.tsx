import React from 'react';
import { faqs, isConfirmed, project } from '../lib/content';

export const JsonLd: React.FC = () => {
  const realEstateSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: project.agency.name,
    description: `${project.projectName} (${project.projectAcronym}) authorized briefing desk.`,
    telephone: project.agency.phoneTel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '98-D, DHA Phase 8 Broadway Commercial',
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
    employee: {
      '@type': 'Person',
      name: project.agency.representative,
    },
  };

  const confirmedFaqs = faqs.filter((f) => isConfirmed(f.question) && isConfirmed(f.answer));
  const faqSchema =
    confirmedFaqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: confirmedFaqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
};
