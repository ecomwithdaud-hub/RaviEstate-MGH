import React from 'react';
import { Locale, i18n, isFieldConfirmed, project } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface BookingStepsSectionProps {
  locale: Locale;
}

export const BookingStepsSection: React.FC<BookingStepsSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const phone = isFieldConfirmed(project.contact.phone) ? project.contact.phone.value : '0300-4154156';
  const person = isFieldConfirmed(project.contact.person)
    ? project.contact.person.value
    : 'Mr. Nawaz Lashari';
  const agency = isFieldConfirmed(project.contact.presentedBy)
    ? project.contact.presentedBy.value
    : 'Ravi Estate';
  const address = isFieldConfirmed(project.contact.address)
    ? project.contact.address.value
    : '98-D, DHA Phase 8 Broadway Commercial, Lahore';

  const steps = [
    {
      step: 1,
      title: 'Contact Ravi Estate',
      description: `Call or WhatsApp ${person} at ${agency} on ${phone}.`,
    },
    {
      step: 2,
      title: 'Select Plot or Villa Size',
      description: 'Choose from confirmed residential, commercial, or villa options.',
    },
    {
      step: 3,
      title: 'Request Payment Plan',
      description: 'Receive the current payment plan directly on WhatsApp or in person.',
    },
    {
      step: 4,
      title: 'Visit Office or Site',
      description: `Visit ${address} to finalize your file inquiry.`,
    },
  ];

  return (
    <SectionShell
      id="booking"
      eyebrow={t.sections.booking.eyebrow}
      title={t.sections.booking.title}
      dark
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl border border-[#C9A24B]/30 bg-[#FAF6EC]/5 p-6"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#C9A24B] font-serif text-lg font-bold text-[#1B2420]">
              0{item.step}
            </span>
            <h3 className="mt-4 font-serif text-xl font-semibold text-[#FAF6EC]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#FAF6EC]/75">{item.description}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
};
