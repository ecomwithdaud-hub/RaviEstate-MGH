import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Locale, i18n, isFieldConfirmed, project } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface QuickFactsSectionProps {
  locale: Locale;
}

const AnimatedCounter: React.FC<{ value: string }> = ({ value }) => {
  const num = Number(value.replace(/[^0-9.]/g, ''));
  const isNumeric = !Number.isNaN(num) && num > 0 && /^\d+(\.\d+)?$/.test(value.trim());
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(isNumeric && !shouldReduceMotion ? 0 : num);

  useEffect(() => {
    if (!isNumeric || shouldReduceMotion) return;
    let frame = 0;
    const totalFrames = 24;
    const timer = window.setInterval(() => {
      frame += 1;
      setDisplay(Math.round((num * frame) / totalFrames));
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 25);
    return () => window.clearInterval(timer);
  }, [isNumeric, num, shouldReduceMotion]);

  return <>{isNumeric ? display.toLocaleString() : value}</>;
};

export const QuickFactsSection: React.FC<QuickFactsSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const shouldReduceMotion = useReducedMotion();

  const facts: Array<{ id: string; label: string; value: string; unit?: string }> = [];

  if (isFieldConfirmed(project.precincts.total)) {
    facts.push({
      id: 'qf-precincts',
      label: 'Total Precincts',
      value: String(project.precincts.total.value),
      unit: isFieldConfirmed(project.precincts.precinct1)
        ? `Precinct 1: ${project.precincts.precinct1.value}`
        : undefined,
    });
  }

  if (isFieldConfirmed(project.location.area)) {
    facts.push({
      id: 'qf-location',
      label: 'Location',
      value: project.location.area.value,
      unit: isFieldConfirmed(project.location.access) ? project.location.access.value : undefined,
    });
  }

  if (isFieldConfirmed(project.utilities)) {
    facts.push({
      id: 'qf-utilities',
      label: 'Utilities',
      value: String(project.utilities.value.length),
      unit: project.utilities.value.join(' · '),
    });
  }

  if (isFieldConfirmed(project.balloting)) {
    facts.push({
      id: 'qf-balloting',
      label: 'Possession & Balloting',
      value: 'Expected Soon',
      unit: project.balloting.value,
    });
  }

  if (facts.length === 0) return null;

  return (
    <SectionShell
      id="quick-facts"
      eyebrow={t.sections.quickFacts.eyebrow}
      title={t.sections.quickFacts.title}
      className="border-b border-[#C9A24B]/20"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact, idx) => (
          <motion.div
            key={fact.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="rounded-2xl border border-[#C9A24B]/30 bg-white/75 p-6 shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0E6B73]">
              {fact.label}
            </p>
            <p className="mt-3 font-serif text-3xl font-semibold text-[#0A3D2E]">
              <AnimatedCounter value={fact.value} />
            </p>
            {fact.unit && <p className="mt-1.5 text-xs text-[#1B2420]/70">{fact.unit}</p>}
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
};
