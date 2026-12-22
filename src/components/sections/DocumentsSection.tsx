import React from 'react';
import { FileCheck2 } from 'lucide-react';
import { IS_DEV, Locale, i18n } from '../../lib/content';
import { SectionShell } from '../SectionShell';

interface DocumentsSectionProps {
  locale: Locale;
}

const EXPECTED_DOCUMENTS = [
  { id: 'doc-plan', label: 'Payment Plan', path: '/assets/documents/payment-plan.pdf' },
  { id: 'doc-brochure', label: 'Project Brochure', path: '/assets/documents/project-brochure.pdf' },
  { id: 'doc-noc', label: 'Approvals & NOC', path: '/assets/documents/noc-approvals.pdf' },
];

export const DocumentsSection: React.FC<DocumentsSectionProps> = ({ locale }) => {
  const t = i18n[locale];

  // No PDFs exist in the starter pack yet; hide in production, show labelled slots in dev
  if (!IS_DEV) return null;

  return (
    <SectionShell
      id="documents"
      eyebrow={t.sections.documents.eyebrow}
      title={t.sections.documents.title}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {EXPECTED_DOCUMENTS.map((doc) => (
          <div
            key={doc.id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-[#1B2420]/25 bg-[#E6E3DC]/60 p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A3D2E] text-[#C9A24B]">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#0A3D2E]">{doc.label}</h3>
                <p className="font-mono text-[11px] text-[#1B2420]/65">{doc.path}</p>
              </div>
            </div>
            <span className="rounded-lg border border-dashed border-[#1B2420]/25 px-2.5 py-1 text-[11px] text-[#1B2420]/60">
              PDF
            </span>
          </div>
        ))}
      </div>
    </SectionShell>
  );
};
