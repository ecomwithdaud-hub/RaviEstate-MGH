import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Locale, i18n, isFieldConfirmed, project } from '../../lib/content';
import { MediaSlot } from '../MediaSlot';
import { SectionShell } from '../SectionShell';

interface ProgressSectionProps {
  locale: Locale;
}

export const ProgressSection: React.FC<ProgressSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const [sliderPos, setSliderPos] = useState(50);

  const milestones: Array<{ id: string; title: string; description: string }> = [];
  if (isFieldConfirmed(project.precincts.precinct1)) {
    milestones.push({
      id: 'ms-p1',
      title: 'Precinct 1',
      description: project.precincts.precinct1.value,
    });
  }
  if (isFieldConfirmed(project.precincts.others)) {
    milestones.push({
      id: 'ms-others',
      title: 'Remaining Precincts',
      description: project.precincts.others.value,
    });
  }
  if (isFieldConfirmed(project.balloting)) {
    milestones.push({
      id: 'ms-balloting',
      title: 'Balloting & Possession',
      description: project.balloting.value,
    });
  }

  return (
    <SectionShell
      id="progress"
      eyebrow={t.sections.progress.eyebrow}
      title={t.sections.progress.title}
      dark
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#C9A24B]/30 bg-[#FAF6EC]/5 p-4">
            <div className="mb-3 flex items-center justify-between text-xs font-medium text-[#C9A24B]">
              <span>Earlier</span>
              <span>Before / After Comparison</span>
              <span>Latest</span>
            </div>

            <div className="relative overflow-hidden rounded-xl">
              <MediaSlot
                path="/assets/progress/pair-01-after.webp"
                type="image"
                aspectRatio="16/10"
                recommendedSize="1600x1000 (< 350 KB)"
              />
              <div
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                className="pointer-events-none absolute inset-0"
              >
                <MediaSlot
                  path="/assets/progress/pair-01-before.webp"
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

        <div className="space-y-4 lg:col-span-5">
          {milestones.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#FAF6EC]/15 bg-[#FAF6EC]/5 p-5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C9A24B]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Confirmed Status</span>
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#FAF6EC]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#FAF6EC]/80">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
};
