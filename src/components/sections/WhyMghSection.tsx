import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Landmark, MapPin, ShieldCheck, Trees, Waves } from 'lucide-react';
import { IS_DEV, Locale, i18n, isConfirmed, project } from '../../lib/content';
import { SectionShell } from '../SectionShell';

const iconMap = {
  Waves,
  MapPin,
  ShieldCheck,
  Trees,
  Compass,
  Landmark,
};

interface WhyMghSectionProps {
  locale: Locale;
}

export const WhyMghSection: React.FC<WhyMghSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const shouldReduceMotion = useReducedMotion();
  const items = project.whyMgh.filter((item) => IS_DEV || isConfirmed(item.title));

  if (items.length === 0) return null;

  return (
    <SectionShell
      id="why-mgh"
      eyebrow={t.sections.whyMgh.eyebrow}
      title={t.sections.whyMgh.title}
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Compass;
          const confirmed = isConfirmed(item.title);
          return (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-2xl border border-[#C9A24B]/30 bg-white/80 p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#C9A24B] hover:shadow-md"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A3D2E] text-[#C9A24B] transition-colors group-hover:bg-[#0E6B73]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#0A3D2E]">
                {confirmed ? item.title : `Highlight 0${idx + 1} — [TO CONFIRM]`}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1B2420]/75">
                {isConfirmed(item.description) ? item.description : '[TO CONFIRM]'}
              </p>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
};
