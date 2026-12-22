import React from 'react';
import { IS_DEV, Locale, i18n, isConfirmed, project } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface BookingStepsSectionProps {
  locale: Locale;
}

export const BookingStepsSection: React.FC<BookingStepsSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const steps = project.bookingSteps.filter((s) => IS_DEV || isConfirmed(s.title));
  if (steps.length === 0) return null;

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
            <h3 className="mt-4 font-serif text-xl font-semibold text-[#FAF6EC]">
              {isConfirmed(item.title) ? item.title : `Step 0${item.step} — [TO CONFIRM]`}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#FAF6EC]/75">{item.description}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
};
