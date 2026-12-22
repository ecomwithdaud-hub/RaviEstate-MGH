import React from 'react';
import { MessageCircle, Phone, Share2 } from 'lucide-react';
import {
  AGENCY_PHONE_TEL,
  Locale,
  getShareWhatsAppHref,
  getWhatsAppHref,
  i18n,
  isFieldConfirmed,
  project,
  trackEvent,
} from '../../lib/content';

interface FinalCtaSectionProps {
  locale: Locale;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const phoneDisplay = isFieldConfirmed(project.contact.phone)
    ? project.contact.phone.value
    : '0300-4154156';

  return (
    <section className="bg-[#0E6B73] py-16 text-[#FAF6EC] sm:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C9A24B]">
          {t.sections.finalCta.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
          {t.sections.finalCta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-[#FAF6EC]/85 sm:text-base">
          {t.sections.finalCta.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={getWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'final_cta' })}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C9A24B] px-6 py-3.5 text-sm font-semibold text-[#1B2420] shadow-lg hover:bg-[#d6b15c]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.actions.whatsapp}</span>
          </a>

          <a
            href={`tel:${AGENCY_PHONE_TEL}`}
            onClick={() => trackEvent('call_click', { location: 'final_cta' })}
            className="inline-flex items-center gap-2 rounded-xl border border-[#FAF6EC]/35 bg-[#FAF6EC]/10 px-6 py-3.5 text-sm font-semibold text-[#FAF6EC] hover:bg-[#FAF6EC]/20"
          >
            <Phone className="h-4 w-4 text-[#C9A24B]" />
            <span>{phoneDisplay}</span>
          </a>

          <a
            href={getShareWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('share_click', { location: 'final_cta' })}
            className="inline-flex items-center gap-2 rounded-xl border border-[#C9A24B]/50 px-5 py-3.5 text-xs font-semibold text-[#FAF6EC] hover:bg-[#FAF6EC]/10"
          >
            <Share2 className="h-4 w-4 text-[#C9A24B]" />
            <span>{t.actions.share}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
