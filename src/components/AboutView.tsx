import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  CERTIFICATIONS,
  COMPETENCIES,
  EDUCATION,
  LANGUAGES,
  PROFILE,
  TARGET_ROLES,
  type CompetencyCategory,
} from '../data/portfolioData';
import { filterCompetencies } from '../utils/portfolioLogic';

const COMPETENCY_TABS: { id: CompetencyCategory; label: string }[] = [
  { id: 'all', label: `All (${COMPETENCIES.length})` },
  { id: 'operations-leadership', label: 'A. Operations & Leadership' },
  { id: 'compliance-audit', label: 'B. Compliance & Audit' },
  { id: 'process-improvement', label: 'C. Process Improvement' },
  { id: 'reporting-data', label: 'D. Reporting & Data Analysis' },
  { id: 'tools-technology', label: 'E. Tools & Technology' },
  { id: 'communication-stakeholder', label: 'F. Communication & Stakeholder Management' },
];

export function AboutView() {
  const [selectedCategory, setSelectedCategory] = useState<CompetencyCategory>('all');

  const visibleCompetencies = useMemo(
    () => filterCompetencies(COMPETENCIES, selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="space-y-16 pb-24 pt-12 md:pt-16">
      {/* Intro & Operations Profile */}
      <section aria-labelledby="about-heading" className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <p className="text-sm font-medium text-sky-400">About Virendra Basiya</p>
          <h1
            id="about-heading"
            className="text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl"
          >
            People leadership paired with structured business processes
          </h1>
          <p className="font-serif text-lg italic text-slate-300">
            &ldquo;Using data validation, Excel reporting, and practical operational tools to make daily execution clearer and more reliable.&rdquo;
          </p>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-slate-300 lg:col-span-7">
          <p>
            I am an experienced operations, compliance, and process improvement professional with 15+ years across team leadership, audit support, customer service, and operational reporting. Across UK healthcare operations, regulated financial services, recruitment, and front-line retail supervision, my focus has consistently been connecting day-to-day people management with dependable business processes.
          </p>
          <p>
            Rather than relying on manual spreadsheet checks, I use data validation, structured workflows, and practical reporting technology to improve business operations—building automated Excel productivity trackers, Power Query transformations, Power Pivot data models, XLOOKUP checks, and Pivot Table dashboards, supported by foundational Power BI knowledge and clear stakeholder communication.
          </p>
          <div className="space-y-3 border-t border-slate-800/90 pt-5 text-sm text-slate-300">
            <p className="font-semibold text-slate-100">Transferable Cross-Industry Positioning</p>
            <p className="text-slate-300">{PROFILE.targetOpportunityNote}</p>
            <div className="pt-2">
              <a
                href={PROFILE.cvPdfPath}
                download={PROFILE.cvDownloadFilename}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#0D1526] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800/70 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>Download Full CV (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Target Career Opportunities */}
      <section
        aria-labelledby="target-roles-heading"
        className="space-y-6 border-t border-slate-800/80 pt-14"
      >
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-sky-400">Career Direction · Cross-Industry</p>
          <h2 id="target-roles-heading" className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Target career opportunities
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            My experience in KPI/SLA management, team supervision, compliance monitoring, audit readiness, and MIS reporting transfers directly across industries—not limited to healthcare recruitment.
          </p>
        </div>

        <div
          data-testid="target-roles-grid"
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-800/70 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TARGET_ROLES.map((roleTitle, idx) => (
            <div key={roleTitle} className="bg-[#0D1526] px-6 py-5">
              <p className="font-mono text-xs text-sky-400 tabular-nums">
                {String(idx + 1).padStart(2, '0')}.
              </p>
              <p className="mt-1.5 text-sm font-semibold text-slate-100">{roleTitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 6-Category Skills Matrix */}
      <section aria-labelledby="competencies-heading" className="space-y-6 border-t border-slate-800/80 pt-14">
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 id="competencies-heading" className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Core skills &amp; proficiency levels
            </h2>
            <p className="text-sm text-slate-400">
              Organised across six core categories with clear distinction between applied/advanced operational strengths and foundational skills.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/90 bg-[#0D1526] p-1"
          >
            {COMPETENCY_TABS.map((tab) => {
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  aria-pressed={isSelected}
                  className={`min-h-10 rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="competencies-grid"
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-800/70 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCompetencies.map((comp) => (
            <article key={comp.name} className="bg-[#0D1526] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-sky-400">{comp.categoryLabel}</span>
                <span
                  className={
                    comp.proficiency === 'Foundational' ? 'text-slate-400' : 'text-slate-300'
                  }
                >
                  {comp.proficiency}
                </span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-50">{comp.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{comp.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Education, Certifications & Languages */}
      <section aria-labelledby="background-heading" className="border-t border-slate-800/80 pt-14">
        <h2 id="background-heading" className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
          Education, certifications &amp; languages
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-sky-400">Education</h3>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="border-t border-slate-800/80 pt-4">
                <p className="text-base font-semibold text-slate-100">{edu.degree}</p>
                <p className="mt-1 text-sm text-slate-300">
                  {edu.institution}, {edu.location}
                </p>
                <p className="mt-1.5 font-mono text-xs text-slate-400 tabular-nums">{edu.year}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-sky-400">Certifications &amp; Courses</h3>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="border-t border-slate-800/80 pt-4">
                <p className="text-base font-semibold text-slate-100">{cert.title}</p>
                <p className="mt-1 text-sm text-slate-300">
                  {cert.issuer} · <span className="font-mono tabular-nums">{cert.year}</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{cert.focus}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-sky-400">Languages</h3>
            <ul className="divide-y divide-slate-800/80 border-t border-slate-800/80">
              {LANGUAGES.map((lang) => (
                <li key={lang.name} className="flex items-center justify-between py-3.5 text-sm">
                  <span className="font-semibold text-slate-100">{lang.name}</span>
                  <span className="text-xs text-slate-400">{lang.proficiency}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
