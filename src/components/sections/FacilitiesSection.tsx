import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { IS_DEV, Locale, claims, i18n, isConfirmed } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface FacilitiesSectionProps {
  locale: Locale;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const visibleFacilities = claims.facilities.filter(
    (f) => IS_DEV || (f.verified && isConfirmed(f.name))
  );

  if (visibleFacilities.length === 0) return null;

  return (
    <SectionShell
      id="facilities"
      eyebrow={t.sections.facilities.eyebrow}
      title={t.sections.facilities.title}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleFacilities.map((fac, idx) => {
          const isAvailable = fac.status === 'Available';
          return (
            <div
              key={fac.id}
              className="rounded-2xl border border-[#C9A24B]/30 bg-white/80 p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    isAvailable
                      ? 'bg-[#0A3D2E]/10 text-[#0A3D2E]'
                      : 'bg-[#0E6B73]/12 text-[#0E6B73]'
                  }`}
                >
                  {isAvailable ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  <span>{isAvailable ? t.badges.available : t.badges.planned}</span>
                </span>
                {!fac.verified && IS_DEV && (
                  <span className="text-[10px] font-mono text-[#1B2420]/50">unverified</span>
                )}
              </div>

              <h3 className="mt-4 font-serif text-xl font-semibold text-[#0A3D2E]">
                {isConfirmed(fac.name) ? fac.name : `Facility 0${idx + 1} — [TO CONFIRM]`}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#1B2420]/70">
                {isConfirmed(fac.notes) ? fac.notes : '[TO CONFIRM]'}
              </p>
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
};
