import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  AGENCY_PHONE_TEL,
  Locale,
  getAllowedMedia,
  getWhatsAppHref,
  i18n,
  isFieldConfirmed,
  project,
  trackEvent,
} from '../../lib/content';

interface FooterSectionProps {
  locale: Locale;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const raviLogo = getAllowedMedia('/assets/brand/ravi-estate-logo.png');

  const projectName = isFieldConfirmed(project.name) ? project.name.value : 'Mangla Greens Housing';
  const agencyName = isFieldConfirmed(project.contact.presentedBy)
    ? project.contact.presentedBy.value
    : 'Ravi Estate';
  const personName = isFieldConfirmed(project.contact.person)
    ? project.contact.person.value
    : 'Mr. Nawaz Lashari';
  const phoneDisplay = isFieldConfirmed(project.contact.phone)
    ? project.contact.phone.value
    : '0300-4154156';
  const address = isFieldConfirmed(project.contact.address)
    ? project.contact.address.value
    : '98-D, DHA Phase 8 Broadway Commercial, Lahore, Pakistan';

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
            <div className="mt-3 flex items-center gap-3.5">
              {raviLogo && (
                <img
                  src={raviLogo.file}
                  alt={raviLogo.alt}
                  className="h-12 w-auto rounded-lg bg-white/95 p-1 object-contain"
                />
              )}
              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#FAF6EC]">{agencyName}</h2>
                <p className="mt-0.5 text-base font-medium text-[#C9A24B]">{personName}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#FAF6EC]/70">
              {t.footer.disclaimer}
            </p>
          </div>

          <div className="space-y-3 md:col-span-6">
            <a
              href={`tel:${AGENCY_PHONE_TEL}`}
              onClick={() => trackEvent('call_click', { location: 'footer' })}
              className="flex items-center gap-3 text-sm text-[#FAF6EC]/90 hover:text-[#C9A24B]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#C9A24B]" />
              <span>{phoneDisplay}</span>
            </a>

            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
              className="flex items-center gap-3 text-sm text-[#FAF6EC]/90 hover:text-[#C9A24B]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#C9A24B]" />
              <span>WhatsApp: {phoneDisplay}</span>
            </a>

            <div className="flex items-start gap-3 text-sm text-[#FAF6EC]/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]" />
              <span>{address}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF6EC]/15 pt-6 text-xs text-[#FAF6EC]/60">
          <span>
            © {new Date().getFullYear()} {projectName} · {agencyName}
          </span>
          <span>{t.footer.preparedBy}</span>
        </div>
      </div>
    </footer>
  );
};
