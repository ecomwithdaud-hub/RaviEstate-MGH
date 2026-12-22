import React, { useState } from 'react';
import { Globe, Menu, Phone, Share2, X } from 'lucide-react';
import {
  AGENCY_PHONE_TEL,
  Locale,
  getAllowedMedia,
  getShareWhatsAppHref,
  i18n,
  isFieldConfirmed,
  project,
  trackEvent,
} from '../lib/content';

interface HeaderProps {
  locale: Locale;
  onToggleLocale: () => void;
}

export const Header: React.FC<HeaderProps> = ({ locale, onToggleLocale }) => {
  const [open, setOpen] = useState(false);
  const t = i18n[locale];

  const mghLogo = getAllowedMedia('/assets/brand/mgh-logo.jpg');
  const projectName = isFieldConfirmed(project.name) ? project.name.value : 'Mangla Greens Housing';
  const agencyName = isFieldConfirmed(project.contact.presentedBy)
    ? project.contact.presentedBy.value
    : 'Ravi Estate';
  const phoneDisplay = isFieldConfirmed(project.contact.phone)
    ? project.contact.phone.value
    : '0300-4154156';

  const links = [
    { href: '#hero', label: t.nav.overview },
    { href: '#location', label: t.nav.location },
    { href: '#masterplan', label: t.nav.masterplan },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#progress', label: t.nav.progress },
    { href: '#plots', label: t.nav.plots },
    { href: '#videos', label: t.nav.videos },
    { href: '#faqs', label: t.nav.faqs },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#C9A24B]/25 bg-[#FAF6EC]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3">
          {mghLogo ? (
            <img
              src={mghLogo.file}
              alt={mghLogo.alt}
              className="h-9 w-9 rounded-lg border border-[#C9A24B]/40 object-cover"
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A3D2E] font-serif text-base font-bold text-[#C9A24B]">
              MGH
            </span>
          )}
          <div className="leading-tight">
            <span className="block font-serif text-base font-semibold text-[#0A3D2E] sm:text-lg">
              {projectName}
            </span>
            <span className="block text-[11px] tracking-wider uppercase text-[#0E6B73]">
              {agencyName}
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-medium tracking-wide text-[#1B2420]/80 transition-colors hover:text-[#0A3D2E]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0A3D2E]/20 px-3 py-1.5 text-xs font-medium text-[#0A3D2E] transition-colors hover:border-[#C9A24B] hover:bg-[#0A3D2E]/5"
          >
            <Globe className="h-3.5 w-3.5 text-[#C9A24B]" />
            <span>{locale === 'en' ? 'اردو' : 'EN'}</span>
          </button>

          <a
            href={getShareWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('share_click', { location: 'header' })}
            className="hidden items-center gap-1.5 rounded-full border border-[#C9A24B]/60 px-3 py-1.5 text-xs font-medium text-[#0A3D2E] transition-colors hover:bg-[#C9A24B]/15 sm:inline-flex"
          >
            <Share2 className="h-3.5 w-3.5 text-[#C9A24B]" />
            <span>Share</span>
          </a>

          <a
            href={`tel:${AGENCY_PHONE_TEL}`}
            onClick={() => trackEvent('call_click', { location: 'header' })}
            className="hidden items-center gap-1.5 rounded-full bg-[#0A3D2E] px-3.5 py-1.5 text-xs font-medium text-[#FAF6EC] transition-colors hover:bg-[#0E6B73] md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#C9A24B]" />
            <span>{phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0A3D2E]/15 text-[#0A3D2E] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#C9A24B]/20 bg-[#FAF6EC] px-4 py-4 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#1B2420] hover:bg-[#0A3D2E]/5"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
