import React, { useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { Locale, i18n, isFieldConfirmed, project } from '../../lib/content';
import { MediaSlot } from '../MediaSlot';
import { SectionShell } from '../SectionShell';

interface MasterplanSectionProps {
  locale: Locale;
}

export const MasterplanSection: React.FC<MasterplanSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const [zoom, setZoom] = useState(1);
  const { precincts } = project;

  const precinctCards: Array<{ id: string; name: string; status: string; notes?: string }> = [];
  if (isFieldConfirmed(precincts.precinct1)) {
    precinctCards.push({
      id: 'precinct-1',
      name: 'Precinct 1',
      status: precincts.precinct1.value,
    });
  }
  if (isFieldConfirmed(precincts.others)) {
    precinctCards.push({
      id: 'precinct-others',
      name: isFieldConfirmed(precincts.total)
        ? `Precincts 2–${precincts.total.value}`
        : 'Remaining Precincts',
      status: 'In Progress',
      notes: precincts.others.value,
    });
  }

  return (
    <SectionShell
      id="masterplan"
      eyebrow={t.sections.masterplan.eyebrow}
      title={t.sections.masterplan.title}
      subtitle={
        isFieldConfirmed(precincts.total)
          ? `${precincts.total.value} precincts planned across the project.`
          : undefined
      }
    >
      <div className="rounded-2xl border border-[#C9A24B]/30 bg-white/80 p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium tracking-wider uppercase text-[#0E6B73]">
            Interactive Masterplan Viewer ({Math.round(zoom * 100)}%)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              aria-label={t.actions.zoomOut}
              className="inline-flex items-center gap-1 rounded-lg border border-[#0A3D2E]/20 px-3 py-1.5 text-xs font-medium text-[#0A3D2E] hover:bg-[#0A3D2E]/5"
            >
              <ZoomOut className="h-3.5 w-3.5" />
              <span>{t.actions.zoomOut}</span>
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
              aria-label={t.actions.zoomIn}
              className="inline-flex items-center gap-1 rounded-lg border border-[#0A3D2E]/20 px-3 py-1.5 text-xs font-medium text-[#0A3D2E] hover:bg-[#0A3D2E]/5"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>{t.actions.zoomIn}</span>
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label={t.actions.resetZoom}
              className="inline-flex items-center gap-1 rounded-lg border border-[#C9A24B]/40 px-3 py-1.5 text-xs font-medium text-[#0A3D2E] hover:bg-[#C9A24B]/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.actions.resetZoom}</span>
            </button>
          </div>
        </div>

        <div className="overflow-auto rounded-xl">
          <div
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            className="transition-transform duration-200"
          >
            <MediaSlot
              path="/assets/masterplan/masterplan.webp"
              type="image"
              aspectRatio="16/10"
              recommendedSize="2400x1500 (< 500 KB)"
            />
          </div>
        </div>

        {precinctCards.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {precinctCards.map((precinct) => (
              <div
                key={precinct.id}
                className="rounded-xl border border-[#C9A24B]/25 bg-[#FAF6EC] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-[#0A3D2E]">
                    {precinct.name}
                  </h3>
                  <span className="rounded-full bg-[#0E6B73]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#0E6B73]">
                    {precinct.status}
                  </span>
                </div>
                {precinct.notes && (
                  <p className="mt-2 text-xs text-[#1B2420]/70">{precinct.notes}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </SectionShell>
  );
};
