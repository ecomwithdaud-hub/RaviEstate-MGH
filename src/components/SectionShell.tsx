import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { trackEvent } from '../lib/content';

interface SectionShellProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const SectionShell: React.FC<SectionShellProps> = ({
  id,
  eyebrow,
  title,
  subtitle,
  dark = false,
  children,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackEvent('section_view', { section: id });
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id]);

  return (
    <section
      id={id}
      ref={ref}
      className={`py-16 sm:py-24 ${
        dark ? 'bg-[#0A3D2E] text-[#FAF6EC]' : 'bg-[#FAF6EC] text-[#1B2420]'
      } ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-10 sm:mb-14"
        >
          {eyebrow && (
            <p className="mb-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#C9A24B]">
              {eyebrow}
            </p>
          )}
          <h2
            className={`text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl ${
              dark ? 'text-[#FAF6EC]' : 'text-[#0A3D2E]'
            }`}
          >
            {title}
          </h2>
          <div className="mt-4 h-px w-20 bg-[#C9A24B]" />
          {subtitle && (
            <p
              className={`mt-4 max-w-2xl text-base leading-relaxed ${
                dark ? 'text-[#FAF6EC]/80' : 'text-[#1B2420]/75'
              }`}
            >
              {subtitle}
            </p>
          )}
        </motion.div>

        {children}
      </div>
    </section>
  );
};
