import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Landmark, MapPin, ShieldCheck, Trees, Waves } from 'lucide-react';
import { Locale, i18n, isFieldConfirmed, project } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface WhyMghSectionProps {
  locale: Locale;
}

export const WhyMghSection: React.FC<WhyMghSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const shouldReduceMotion = useReducedMotion();

  const items: Array<{ id: string; icon: React.ComponentType<{ className?: string }>; title: string; description: string }> = [];

  if (isFieldConfirmed(project.location.area)) {
    items.push({
      id: 'why-area',
      icon: MapPin,
      title: project.location.area.value,
      description: isFieldConfirmed(project.location.nearby)
        ? project.location.nearby.value
        : 'Prime residential setting.',
    });
  }

  if (isFieldConfirmed(project.location.access)) {
    items.push({
      id: 'why-access',
      icon: Compass,
      title: 'Road Connectivity',
      description: project.location.access.value,
    });
  }

  if (isFieldConfirmed(project.precincts.total) && isFieldConfirmed(project.precincts.precinct1)) {
    items.push({
      id: 'why-precincts',
      icon: Landmark,
      title: `${project.precincts.total.value} Planned Precincts`,
      description: `Precinct 1: ${project.precincts.precinct1.value}. ${
        isFieldConfirmed(project.precincts.others) ? project.precincts.others.value : ''
      }`.trim(),
    });
  }

  if (isFieldConfirmed(project.utilities)) {
    items.push({
      id: 'why-utilities',
      icon: ShieldCheck,
      title: 'Core Utilities Available',
      description: project.utilities.value.join(', '),
    });
  }

  if (isFieldConfirmed(project.plots.residential)) {
    items.push({
      id: 'why-plots',
      icon: Trees,
      title: 'Residential & Commercial Options',
      description: `Residential: ${project.plots.residential.value.join(', ')}. ${
        isFieldConfirmed(project.plots.villas) ? `Villas: ${project.plots.villas.value.join(', ')}.` : ''
      }`,
    });
  }

  if (isFieldConfirmed(project.balloting)) {
    items.push({
      id: 'why-balloting',
      icon: Waves,
      title: 'Upcoming Milestone',
      description: project.balloting.value,
    });
  }

  if (items.length === 0) return null;

  return (
    <SectionShell
      id="why-mgh"
      eyebrow={t.sections.whyMgh.eyebrow}
      title={t.sections.whyMgh.title}
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => {
          const Icon = item.icon;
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
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1B2420]/75">
                {item.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
};
