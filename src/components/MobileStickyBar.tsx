import React from 'react';
import { MessageCircle, Phone, Share2 } from 'lucide-react';
import {
  AGENCY_PHONE_TEL,
  Locale,
  getShareWhatsAppHref,
  getWhatsAppHref,
  i18n,
  trackEvent,
} from '../lib/content';

interface MobileStickyBarProps {
  locale: Locale;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ locale }) => {
  const t = i18n[locale];

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#C9A24B]/35 bg-[#0A3D2E]/95 px-3 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={`tel:${AGENCY_PHONE_TEL}`}
          onClick={() => trackEvent('call_click', { location: 'mobile_sticky' })}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#FAF6EC]/25 bg-[#FAF6EC]/10 px-3 py-2.5 text-xs font-semibold text-[#FAF6EC]"
        >
          <Phone className="h-4 w-4 text-[#C9A24B]" />
          <span>{t.actions.call}</span>
        </a>

        <a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'mobile_sticky' })}
          className="inline-flex flex-[1.4] items-center justify-center gap-1.5 rounded-xl bg-[#C9A24B] px-3 py-2.5 text-xs font-semibold text-[#1B2420]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>

        <a
          href={getShareWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.actions.share}
          onClick={() => trackEvent('share_click', { location: 'mobile_sticky' })}
          className="inline-flex items-center justify-center rounded-xl border border-[#C9A24B]/40 px-3 py-2.5 text-[#C9A24B]"
        >
          <Share2 className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
};
