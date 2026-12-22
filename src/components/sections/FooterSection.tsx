import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { Locale, getWhatsAppHref, i18n, project, trackEvent } from '../../lib/content';

interface FooterSectionProps {
  locale: Locale;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ locale }) => {
  const t = i18n[locale];

  return (
    <footer
      id="contact"
      className="border-t border-[#C9A24B]/30 bg-[#0A3D2E] pb-24 pt-14 text-[#FAF6EC] md:pb-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A24B]">
              {t.footer.authorizedDesk}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FAF6EC]">
              {project.agency.name}
            </h2>
            <p className="mt-1 text-base font-medium text-[#C9A24B]">
              {project.agency.representative}
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#FAF6EC]/70">
              {t.footer.disclaimer}
            </p>
          </div>

          <div className="space-y-3 md:col-span-6">
            <a
              href={`tel:${project.agency.phoneTel}`}
              onClick={() => trackEvent('call_click', { location: 'footer' })}
              className="flex items-center gap-3 text-sm text-[#FAF6EC]/90 hover:text-[#C9A24B]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#C9A24B]" />
              <span>{project.agency.phoneDisplay}</span>
            </a>

            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
              className="flex items-center gap-3 text-sm text-[#FAF6EC]/90 hover:text-[#C9A24B]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#C9A24B]" />
              <span>WhatsApp: {project.agency.phoneDisplay}</span>
            </a>

            <div className="flex items-start gap-3 text-sm text-[#FAF6EC]/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]" />
              <span>{project.agency.address}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF6EC]/15 pt-6 text-xs text-[#FAF6EC]/60">
          <span>
            © {new Date().getFullYear()} {project.projectName} · {project.agency.name}
          </span>
          <span>{t.footer.preparedBy}</span>
        </div>
      </div>
    </footer>
  );
};
