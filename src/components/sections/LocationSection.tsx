import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { IS_DEV, Locale, i18n, isConfirmed, project } from '../../lib/content';
import { MediaSlot } from '../MediaSlot';
import { SectionShell } from '../SectionShell';

interface LocationSectionProps {
  locale: Locale;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const { location } = project;
  const chips = location.distanceChips.filter((c) => IS_DEV || (isConfirmed(c.place) && isConfirmed(c.distance)));
  const notes = location.accessNotes.filter((n) => IS_DEV || isConfirmed(n));

  return (
    <SectionShell
      id="location"
      eyebrow={t.sections.location.eyebrow}
      title={t.sections.location.title}
      subtitle={isConfirmed(location.summary) ? location.summary : IS_DEV ? '[TO CONFIRM]' : undefined}
      dark
    >
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#C9A24B]/35 bg-[#1B2420]/30 p-2">
            <MediaSlot
              path={location.mapSlot}
              type="image"
              aspectRatio="16/10"
              recommendedSize="1600x1000 (< 400 KB)"
              className="rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          {chips.length > 0 && (
            <div>
              <h3 className="mb-3 flex items-center gap-2 font-serif text-xl font-semibold text-[#C9A24B]">
                <Navigation className="h-4 w-4" />
                <span>Key Distances</span>
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {chips.map((chip) => (
                  <div
                    key={chip.id}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/40 bg-[#FAF6EC]/10 px-4 py-2 text-xs"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#C9A24B]" />
                    <span className="font-medium text-[#FAF6EC]">{chip.place}</span>
                    <span className="text-[#C9A24B]">{chip.distance}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {notes.length > 0 && (
            <div className="rounded-2xl border border-[#FAF6EC]/15 bg-[#FAF6EC]/5 p-6">
              <h3 className="font-serif text-xl font-semibold text-[#FAF6EC]">Access Notes</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#FAF6EC]/80">
                {notes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A24B]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </SectionShell>
  );
};
