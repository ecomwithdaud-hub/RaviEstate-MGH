import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { IS_DEV, Locale, i18n, isConfirmed, project } from '../../lib/content';
import { MediaSlot } from '../MediaSlot';
import { SectionShell } from '../SectionShell';

interface ProgressSectionProps {
  locale: Locale;
}

export const ProgressSection: React.FC<ProgressSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const [sliderPos, setSliderPos] = useState(50);
  const pair = project.progress.beforeAfter[0];
  const timeline = project.progress.timeline.filter((item) => IS_DEV || isConfirmed(item.title));

  return (
    <SectionShell
      id="progress"
      eyebrow={t.sections.progress.eyebrow}
      title={t.sections.progress.title}
      dark
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {pair && (
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#C9A24B]/30 bg-[#FAF6EC]/5 p-4">
              <div className="mb-3 flex items-center justify-between text-xs font-medium text-[#C9A24B]">
                <span>{pair.beforeLabel}</span>
                <span>{isConfirmed(pair.title) ? pair.title : 'Site Comparison — [TO CONFIRM]'}</span>
                <span>{pair.afterLabel}</span>
              </div>

              <div className="relative overflow-hidden rounded-xl">
                <MediaSlot
                  path={pair.afterSlot}
                  type="image"
                  aspectRatio="16/10"
                  recommendedSize="1600x1000 (< 350 KB)"
                />
                <div
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  className="pointer-events-none absolute inset-0"
                >
                  <MediaSlot
                    path={pair.beforeSlot}
                    type="image"
                    aspectRatio="16/10"
                    recommendedSize="1600x1000 (< 350 KB)"
                  />
                </div>
                <div
                  style={{ left: `${sliderPos}%` }}
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#C9A24B]"
                />
              </div>

              <label className="mt-4 block text-xs text-[#FAF6EC]/70">
                <span className="sr-only">Compare before and after</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="w-full accent-[#C9A24B]"
                />
              </label>
            </div>
          </div>
        )}

        <div className="space-y-4 lg:col-span-5">
          {timeline.map((item, idx) => (
            <div
              key={item.id}
              className="relative rounded-2xl border border-[#FAF6EC]/15 bg-[#FAF6EC]/5 p-5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C9A24B]">
                <Calendar className="h-3.5 w-3.5" />
                <span>{item.date}</span>
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#FAF6EC]">
                {isConfirmed(item.title) ? item.title : `Milestone 0${idx + 1} — [TO CONFIRM]`}
              </h3>
              <p className="mt-1.5 text-sm text-[#FAF6EC]/75">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
};
