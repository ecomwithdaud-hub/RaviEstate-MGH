import React from 'react';
import { AGENCY_PHONE_TEL, faqs, isFieldConfirmed, project } from '../lib/content';

export const JsonLd: React.FC = () => {
  const agencyName = isFieldConfirmed(project.contact.presentedBy)
    ? project.contact.presentedBy.value
    : 'Ravi Estate';
  const projectName = isFieldConfirmed(project.name) ? project.name.value : 'Mangla Greens Housing';
  const shortName = isFieldConfirmed(project.shortName) ? project.shortName.value : 'MGH';
  const personName = isFieldConfirmed(project.contact.person)
    ? project.contact.person.value
    : 'Mr. Nawaz Lashari';

  const realEstateSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: agencyName,
    description: `${projectName} (${shortName}) authorized briefing desk.`,
    telephone: AGENCY_PHONE_TEL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '98-D, DHA Phase 8 Broadway Commercial',
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
    employee: {
      '@type': 'Person',
      name: personName,
    },
  };

  const faqSchema =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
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
