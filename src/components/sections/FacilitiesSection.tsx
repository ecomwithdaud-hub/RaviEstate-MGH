import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Locale, i18n, isFieldConfirmed, project } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface FacilitiesSectionProps {
  locale: Locale;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ locale }) => {
  const t = i18n[locale];

  const utilities = isFieldConfirmed(project.utilities) ? project.utilities.value : [];
  if (utilities.length === 0) return null;

  return (
    <SectionShell
      id="facilities"
      eyebrow={t.sections.facilities.eyebrow}
      title={t.sections.facilities.title}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {utilities.map((name) => (
          <div
            key={name}
            className="rounded-2xl border border-[#C9A24B]/30 bg-white/80 p-6 shadow-sm"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A3D2E]/10 px-3 py-1 text-xs font-semibold text-[#0A3D2E]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{t.badges.available}</span>
            </span>

            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0A3D2E]">{name}</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#1B2420]/70">
              Confirmed utility available on site.
            </p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
};
