import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Locale, faqs, i18n } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface FaqSectionProps {
  locale: Locale;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <SectionShell
      id="faqs"
      eyebrow={t.sections.faqs.eyebrow}
      title={t.sections.faqs.title}
    >
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.q}
              className="overflow-hidden rounded-2xl border border-[#C9A24B]/30 bg-white/85"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className="font-serif text-lg font-semibold text-[#0A3D2E] sm:text-xl">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#C9A24B] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#C9A24B]/20 px-6 py-4 text-sm leading-relaxed text-[#1B2420]/75">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
};
