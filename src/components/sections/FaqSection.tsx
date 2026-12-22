import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { IS_DEV, Locale, faqs, i18n, isConfirmed } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface FaqSectionProps {
  locale: Locale;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const visibleFaqs = faqs.filter((f) => IS_DEV || (isConfirmed(f.question) && isConfirmed(f.answer)));
  if (visibleFaqs.length === 0) return null;

  return (
    <SectionShell
      id="faqs"
      eyebrow={t.sections.faqs.eyebrow}
      title={t.sections.faqs.title}
    >
      <div className="mx-auto max-w-3xl space-y-3">
        {visibleFaqs.map((faq, idx) => {
          const isOpen = openId === faq.id;
          const q = locale === 'ur' ? faq.questionUr : faq.question;
          const a = locale === 'ur' ? faq.answerUr : faq.answer;

          return (
            <div
              key={faq.id}
              className="overflow-hidden rounded-2xl border border-[#C9A24B]/30 bg-white/85"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className="font-serif text-lg font-semibold text-[#0A3D2E] sm:text-xl">
                  {isConfirmed(q) ? q : `FAQ 0${idx + 1} — ${q}`}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#C9A24B] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#C9A24B]/20 px-6 py-4 text-sm leading-relaxed text-[#1B2420]/75">
                  {a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
};
