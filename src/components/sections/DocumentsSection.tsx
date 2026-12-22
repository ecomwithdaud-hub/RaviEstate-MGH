import React from 'react';
import { Download, FileCheck2 } from 'lucide-react';
import { IS_DEV, Locale, i18n, isConfirmed, project } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface DocumentsSectionProps {
  locale: Locale;
}

export const DocumentsSection: React.FC<DocumentsSectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const docs = project.documents.filter((d) => IS_DEV || isConfirmed(d.title));
  if (docs.length === 0) return null;

  return (
    <SectionShell
      id="documents"
      eyebrow={t.sections.documents.eyebrow}
      title={t.sections.documents.title}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {docs.map((doc, idx) => {
          const confirmed = isConfirmed(doc.title);
          return (
            <div
              key={doc.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[#C9A24B]/30 bg-white/80 p-5 shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A3D2E] text-[#C9A24B]">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0A3D2E]">
                    {confirmed ? doc.title : `Document 0${idx + 1} — [TO CONFIRM]`}
                  </h3>
                  <p className="font-mono text-[11px] text-[#1B2420]/60">{doc.file}</p>
                </div>
              </div>

              {confirmed ? (
                <a
                  href={doc.file}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A3D2E] px-3 py-2 text-xs font-medium text-[#FAF6EC] hover:bg-[#0E6B73]"
                >
                  <Download className="h-3.5 w-3.5 text-[#C9A24B]" />
                  <span>{t.actions.viewDocument}</span>
                </a>
              ) : (
                <span className="rounded-lg border border-dashed border-[#1B2420]/25 px-2.5 py-1 text-[11px] text-[#1B2420]/60">
                  {doc.type}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
};
