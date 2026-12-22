import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Locale, getWhatsAppHref, i18n, isFieldConfirmed, project, trackEvent } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface PlotOptionsSectionProps {
  locale: Locale;
}

export const PlotOptionsSection: React.FC<PlotOptionsSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const { plots } = project;

  const cards: Array<{ id: string; category: string; sizes: string[] }> = [];
  if (isFieldConfirmed(plots.residential)) {
    cards.push({ id: 'res', category: 'Residential Plots', sizes: plots.residential.value });
  }
  if (isFieldConfirmed(plots.commercial)) {
    cards.push({ id: 'comm', category: 'Commercial Plots', sizes: plots.commercial.value });
  }
  if (isFieldConfirmed(plots.villas)) {
    cards.push({ id: 'villas', category: 'Villas', sizes: plots.villas.value });
  }

  if (cards.length === 0) return null;

  return (
    <SectionShell
      id="plots"
      eyebrow={t.sections.plots.eyebrow}
      title={t.sections.plots.title}
      subtitle={isFieldConfirmed(plots.availability) ? plots.availability.value : undefined}
      className="border-t border-[#C9A24B]/20"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex flex-col justify-between rounded-2xl border border-[#C9A24B]/35 bg-white/85 p-6 shadow-sm transition-transform hover:-translate-y-1"
          >
            <div>
              <span className="inline-block rounded-full bg-[#0A3D2E]/10 px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#0A3D2E]">
                {card.category}
              </span>
              <ul className="mt-5 space-y-2.5">
                {card.sizes.map((size) => (
                  <li key={size} className="font-serif text-2xl font-semibold text-[#0A3D2E]">
                    {size}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={getWhatsAppHref(
                `Assalam o Alaikum, please share the payment plan for ${card.category} at Mangla Greens Housing.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'plots', category: card.id })}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-[#0A3D2E]/20 bg-[#FAF6EC] px-4 py-2.5 text-xs font-semibold text-[#0A3D2E] hover:border-[#C9A24B] hover:bg-[#C9A24B]/15"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#0E6B73]" />
              <span>Request Payment Plan</span>
            </a>
          </div>
        ))}
      </div>

      {isFieldConfirmed(plots.prices) && (
        <p className="mt-6 text-center text-xs text-[#1B2420]/70">{plots.prices.value}</p>
      )}
    </SectionShell>
  );
};
