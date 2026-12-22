import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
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
import { MediaSlot } from '../MediaSlot';

interface HeroSectionProps {
  locale: Locale;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const projectName = isFieldConfirmed(project.name) ? project.name.value : 'Mangla Greens Housing';
  const shortName = isFieldConfirmed(project.shortName) ? project.shortName.value : 'MGH';
  const projectLabel = isFieldConfirmed(project.projectLabel) ? project.projectLabel.value : null;
  const tagline = isFieldConfirmed(project.tagline) ? project.tagline.value : null;
  const description = isFieldConfirmed(project.description) ? project.description.value : null;
  const area = isFieldConfirmed(project.location.area) ? project.location.area.value : null;
  const nearby = isFieldConfirmed(project.location.nearby) ? project.location.nearby.value : null;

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
    : '98-D, DHA Phase 8 Broadway Commercial, Lahore';

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative overflow-hidden bg-[#0A3D2E] text-[#FAF6EC]"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="relative z-10 lg:col-span-6">
          <p className="mb-3 text-xs font-semibold tracking-[0.24em] uppercase text-[#C9A24B]">
            {agencyName} Presents · {shortName}
          </p>

          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF6EC] sm:text-5xl lg:text-6xl">
            {projectName}
          </h1>

          {tagline && (
            <p className="mt-4 inline-flex items-center rounded-full border border-[#C9A24B]/50 bg-[#0E6B73]/30 px-4 py-1.5 text-sm font-medium text-[#C9A24B]">
              {tagline}
            </p>
          )}

          {projectLabel && (
            <p className="mt-4 inline-flex items-center rounded-full border border-[#C9A24B]/40 bg-[#FAF6EC]/10 px-3.5 py-1 text-xs font-medium text-[#C9A24B]">
              {projectLabel}
            </p>
          )}

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF6EC]/85 sm:text-lg">
            {description ??
              [area, nearby].filter(Boolean).join(' — ')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C9A24B] px-6 py-3.5 text-sm font-semibold text-[#1B2420] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#d6b15c]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.actions.whatsapp}</span>
            </a>

            <a
              href={`tel:${AGENCY_PHONE_TEL}`}
              onClick={() => trackEvent('call_click', { location: 'hero' })}
              className="inline-flex items-center gap-2 rounded-xl border border-[#FAF6EC]/30 bg-[#FAF6EC]/10 px-6 py-3.5 text-sm font-semibold text-[#FAF6EC] transition-colors hover:bg-[#FAF6EC]/20"
            >
              <Phone className="h-4 w-4 text-[#C9A24B]" />
              <span>
                {t.actions.call}: {phoneDisplay}
              </span>
            </a>

            <a
              href={getShareWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('share_click', { location: 'hero' })}
              className="inline-flex items-center gap-2 rounded-xl border border-[#C9A24B]/40 px-4 py-3.5 text-xs font-medium text-[#C9A24B] transition-colors hover:bg-[#C9A24B]/10"
            >
              <Share2 className="h-4 w-4" />
              <span>{t.actions.share}</span>
            </a>
          </div>

          <p className="mt-6 text-xs text-[#FAF6EC]/65">
            {personName} · {agencyName} · {address}
          </p>
        </div>

        <motion.div
          style={shouldReduceMotion ? undefined : { y: mediaY }}
          className="relative lg:col-span-6"
        >
          <div className="overflow-hidden rounded-2xl border border-[#C9A24B]/30 bg-[#1B2420]/30 p-2 shadow-2xl">
            <MediaSlot
              path="/assets/videos/WhatsApp Video 2026-11-30 at 2.52.52 PM.mp4"
              poster="/assets/gallery/live/WhatsApp Image 2026-11-30 at 2.52.46 PM.jpeg"
              type="video"
              aspectRatio="16/9"
              recommendedSize="1920x1080 (< 15 MB)"
              autoPlayMutedLoop
              priority
              className="rounded-xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
