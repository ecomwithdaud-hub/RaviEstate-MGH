import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { Locale, i18n, isFieldConfirmed, project } from '../../lib/content';
import { MediaSlot } from '../MediaSlot';
import { SectionShell } from '../SectionShell';

interface LocationSectionProps {
  locale: Locale;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const { location } = project;

  const confirmedPoints: Array<{ id: string; label: string; value: string }> = [];
  if (isFieldConfirmed(location.area)) {
    confirmedPoints.push({ id: 'area', label: 'Area', value: location.area.value });
  }
  if (isFieldConfirmed(location.nearby)) {
    confirmedPoints.push({ id: 'nearby', label: 'Surroundings', value: location.nearby.value });
  }
  if (isFieldConfirmed(location.access)) {
    confirmedPoints.push({ id: 'access', label: 'Road Access', value: location.access.value });
  }

  return (
    <SectionShell
      id="location"
      eyebrow={t.sections.location.eyebrow}
      title={t.sections.location.title}
      subtitle={isFieldConfirmed(location.nearby) ? location.nearby.value : undefined}
      dark
    >
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#C9A24B]/35 bg-[#1B2420]/30 p-2">
            {/* Old map in /assets/maps/location-map-OLD-check-motorway-date.png is marked "outdated" and blocked; slot stays placeholder */}
            <MediaSlot
              path="/assets/maps/location-map.png"
              type="image"
              aspectRatio="16/10"
              recommendedSize="1600x1000 (< 400 KB)"
              className="rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#C9A24B]">
            <Navigation className="h-4 w-4" />
            <span>Confirmed Location Details</span>
          </h3>
          {confirmedPoints.map((pt) => (
            <div
              key={pt.id}
              className="rounded-2xl border border-[#FAF6EC]/15 bg-[#FAF6EC]/5 p-5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#C9A24B]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{pt.label}</span>
              </div>
              <p className="mt-2 text-sm text-[#FAF6EC]/85">{pt.value}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
};
