import React from 'react';
import { FileText, Maximize2 } from 'lucide-react';
import { IS_DEV, Locale, i18n, isConfirmed, project } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface PlotOptionsSectionProps {
  locale: Locale;
}

export const PlotOptionsSection: React.FC<PlotOptionsSectionProps> = ({ locale }) => {
  const t = i18n[locale];

  return (
    <SectionShell
      id="plots"
      eyebrow={t.sections.plots.eyebrow}
      title={t.sections.plots.title}
      className="border-t border-[#C9A24B]/20"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {project.plotOptions.map((plot) => (
          <div
            key={plot.id}
            className="flex flex-col justify-between rounded-2xl border border-[#C9A24B]/35 bg-white/85 p-6 shadow-sm transition-transform hover:-translate-y-1"
          >
            <div>
              <span className="inline-block rounded-full bg-[#0A3D2E]/10 px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#0A3D2E]">
                {plot.category}
              </span>
              <h3 className="mt-4 font-serif text-3xl font-semibold text-[#0A3D2E]">
                {plot.size}
              </h3>
              {(IS_DEV || isConfirmed(plot.dimensions)) && (
                <p className="mt-3 flex items-center gap-1.5 text-xs text-[#0E6B73]">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Dimensions: {plot.dimensions}</span>
                </p>
              )}
              {(IS_DEV || isConfirmed(plot.notes)) && (
                <p className="mt-2 text-xs leading-relaxed text-[#1B2420]/70">{plot.notes}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {IS_DEV && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-[#C9A24B]/50 bg-[#FAF6EC] px-6 py-4">
          <div className="flex items-center gap-3 text-sm text-[#0A3D2E]">
            <FileText className="h-5 w-5 text-[#C9A24B]" />
            <span>
              Expected payment plan slot: <code className="font-mono text-xs">{project.paymentPlanPdf}</code>
            </span>
          </div>
          <span className="text-xs text-[#1B2420]/60">Hidden in production until PDF exists</span>
        </div>
      )}
    </SectionShell>
  );
};
