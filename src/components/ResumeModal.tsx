import { useEffect, useState } from 'react';
import { Check, Copy, Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  COMPETENCIES,
  EDUCATION,
  EXPERIENCES,
  LANGUAGES,
  PROFILE,
} from '../data/portfolioData';
import { formatPlainTextResume } from '../utils/portfolioLogic';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(formatPlainTextResume());
    } catch {
      // Fallback when clipboard permission is unavailable
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="print-only-document flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700/90 bg-[#0B1222] text-slate-100 shadow-2xl">
        {/* Toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-6 py-4">
          <div>
            <h2 id="resume-modal-title" className="text-base font-semibold text-slate-50">
              Curriculum Vitae — {PROFILE.fullName}
            </h2>
            <p className="text-xs text-slate-400">Matches official downloadable PDF resume</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>Copied Text</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Plain Text</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <a
              href={PROFILE.cvPdfPath}
              download={PROFILE.cvDownloadFilename}
              data-testid="download-resume-pdf"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Exact Official CV Document Format */}
        <div className="overflow-y-auto bg-white px-8 py-9 text-slate-900 sm:px-12 sm:py-11">
          {/* Centered Header mirroring attached PDF */}
          <div className="text-center">
            <h3 className="text-2xl font-bold tracking-tight text-[#1E3A5F]">
              {PROFILE.fullName}
            </h3>
            <p className="mt-1 text-sm font-bold text-slate-950">{PROFILE.headlineTitle}</p>
            <p className="mt-1.5 text-xs text-slate-700">
              {PROFILE.location} | {PROFILE.phoneDisplay} | {PROFILE.email}
            </p>
            <p className="mt-0.5 text-xs text-slate-700">{PROFILE.linkedinDisplay}</p>
          </div>

          <section className="mt-6">
            <h4 className="border-b border-[#1E3A5F] pb-1 text-xs font-bold tracking-wide text-[#1E3A5F] uppercase">
              Professional Summary
            </h4>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-800 sm:text-[13px]">
              {PROFILE.professionalSummary}
            </p>
          </section>

          <section className="mt-5">
            <h4 className="border-b border-[#1E3A5F] pb-1 text-xs font-bold tracking-wide text-[#1E3A5F] uppercase">
              Core Competencies
            </h4>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-800 sm:text-[13px]">
              {COMPETENCIES.map((item) => item.name).join(' • ')}
            </p>
          </section>

          <section className="mt-5">
            <h4 className="border-b border-[#1E3A5F] pb-1 text-xs font-bold tracking-wide text-[#1E3A5F] uppercase">
              Professional Experience
            </h4>
            <div className="mt-3.5 space-y-5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <p className="text-sm font-bold text-slate-950">{exp.role}</p>
                  <p className="text-xs italic text-slate-700">
                    {exp.company} | {exp.period}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-800 sm:text-[13px]">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h4 className="border-b border-[#1E3A5F] pb-1 text-xs font-bold tracking-wide text-[#1E3A5F] uppercase">
              Education
            </h4>
            <div className="mt-2.5 space-y-1 text-xs text-slate-800 sm:text-[13px]">
              {EDUCATION.map((edu) => (
                <p key={edu.degree}>
                  {edu.degree}, {edu.institution}, {edu.location} ({edu.year})
                </p>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h4 className="border-b border-[#1E3A5F] pb-1 text-xs font-bold tracking-wide text-[#1E3A5F] uppercase">
              Certifications &amp; Courses
            </h4>
            <div className="mt-2.5 space-y-1 text-xs text-slate-800 sm:text-[13px]">
              {CERTIFICATIONS.map((cert) => (
                <p key={cert.title}>
                  {cert.title}, {cert.issuer} ({cert.year})
                </p>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h4 className="border-b border-[#1E3A5F] pb-1 text-xs font-bold tracking-wide text-[#1E3A5F] uppercase">
              Languages
            </h4>
            <p className="mt-2.5 text-xs text-slate-800 sm:text-[13px]">
              {LANGUAGES.map((lang) => lang.name).join(' | ')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
