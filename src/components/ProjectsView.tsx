import { useState } from 'react';
import { ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  PROCESS_IMPROVEMENT_CAPABILITIES,
  REPORTING_CASE_STUDY,
  VELOCE_PROJECT,
  type RoutePath,
} from '../data/portfolioData';

interface ProjectsViewProps {
  onNavigate: (route: RoutePath) => void;
}

export function ProjectsView({ onNavigate }: ProjectsViewProps) {
  const [selectedCapabilityIdx, setSelectedCapabilityIdx] = useState(0);

  const activeCapability =
    VELOCE_PROJECT.capabilities[selectedCapabilityIdx] ?? VELOCE_PROJECT.capabilities[0];

  return (
    <div className="space-y-16 pb-24 pt-10 md:pt-14">
      {/* Project Hero */}
      <section aria-labelledby="projects-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="space-y-4 lg:col-span-8">
          <p className="font-mono text-xs text-sky-400">
            Featured Internal Project · {VELOCE_PROJECT.year} · {VELOCE_PROJECT.classification}
          </p>
          <h1
            id="projects-heading"
            className="text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl"
          >
            {VELOCE_PROJECT.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-300">
            {VELOCE_PROJECT.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
          <a
            href={VELOCE_PROJECT.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap shrink-0"
          >
            <span>Open Reference Prototype</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Background & Business Problem */}
      <section
        aria-labelledby="veloce-background-heading"
        className="grid grid-cols-1 gap-8 border-t border-slate-800/80 pt-14 lg:grid-cols-12"
      >
        <div className="space-y-3 lg:col-span-4">
          <p className="font-mono text-xs text-sky-400">Operational Context</p>
          <h2
            id="veloce-background-heading"
            className="text-2xl font-bold tracking-tight text-slate-50"
          >
            Background and business problem
          </h2>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-8">
          {VELOCE_PROJECT.backgroundProblem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Clear Distinction: Personal Contribution vs Supported Business Processes */}
      <section
        aria-labelledby="contribution-scope-heading"
        className="space-y-6 border-t border-slate-800/80 pt-14"
      >
        <div className="max-w-2xl space-y-2">
          <h2
            id="contribution-scope-heading"
            className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
          >
            Personal contribution &amp; business workflow scope
          </h2>
          <p className="text-sm text-slate-400">
            Clear distinction between my personal operational development work and the team business processes the desktop tool supports.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7">
            <p className="font-mono text-xs text-sky-400">My Contribution</p>
            <h3 className="mt-2 text-lg font-bold text-slate-50">
              Problem identification &amp; tool development
            </h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-200">
              {VELOCE_PROJECT.personalContribution.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7">
            <p className="font-mono text-xs text-sky-400">Supported Business Processes</p>
            <h3 className="mt-2 text-lg font-bold text-slate-50">
              Daily compliance tracking &amp; management reporting
            </h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-200">
              {VELOCE_PROJECT.supportedProcesses.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* Main Verified Capabilities */}
      <section aria-labelledby="capabilities-heading" className="space-y-6 border-t border-slate-800/80 pt-14">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <h2 id="capabilities-heading" className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Main capabilities
            </h2>
            <p className="text-sm text-slate-400">
              Select a capability below to inspect how the workflow supports team members, team leaders, and management reporting.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Veloce Compliance capabilities"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/90 bg-[#0D1526] p-1"
          >
            {VELOCE_PROJECT.capabilities.map((cap, idx) => {
              const isSelected = idx === selectedCapabilityIdx;
              return (
                <button
                  key={cap.index}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCapabilityIdx(idx)}
                  className={`min-h-10 rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-50'
                  }`}
                >
                  {cap.index}. {cap.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Capability Spotlight */}
        <div
          role="tabpanel"
          data-testid="capability-detail-panel"
          className="rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 sm:p-8"
        >
          <p className="font-mono text-xs text-sky-400 tabular-nums">
            Capability {activeCapability.index} of 05
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
            {activeCapability.title}
          </h3>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activeCapability.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* All 5 Verified Capabilities Overview */}
        <div
          data-testid="veloce-capabilities-grid"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {VELOCE_PROJECT.capabilities.map((cap, idx) => (
            <article
              key={cap.index}
              className={`rounded-xl border border-slate-800/90 bg-[#0D1526] p-6 ${
                idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <p className="font-mono text-xs text-sky-400 tabular-nums">{cap.index}.</p>
              <h3 className="mt-2 text-base font-semibold text-slate-50">{cap.title}</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                {cap.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Business Value & Privacy / Technical Accuracy */}
      <section
        aria-labelledby="business-value-heading"
        className="space-y-6 border-t border-slate-800/80 pt-14"
      >
        <div className="rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 sm:p-8">
          <p className="font-mono text-xs text-sky-400">Business Value</p>
          <h2 id="business-value-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-50">
            Focus on compliance follow-ups and operational priorities
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {VELOCE_PROJECT.businessValue}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-1">
            <h3 className="text-lg font-bold text-slate-50">Privacy &amp; technical accuracy</h3>
            <p className="text-sm text-slate-400">
              Internal desktop productivity tool—no real clinician or confidential company records are exposed.
            </p>
          </div>
          <p className="inline-flex items-center gap-2 font-mono text-xs text-sky-400">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Desktop Tool · Local Data Storage</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-800/70 md:grid-cols-2">
          {VELOCE_PROJECT.privacyAndAccuracy.map((spec) => (
            <div key={spec.label} className="bg-[#0D1526] p-6">
              <p className="text-xs font-medium text-slate-400">{spec.label}</p>
              <p className="mt-1.5 font-mono text-sm font-medium text-sky-400">{spec.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{spec.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* General Process Improvement & Excel Reporting Experience */}
      <section aria-labelledby="process-improvement-projects-heading" className="space-y-6 border-t border-slate-800/80 pt-14">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-sky-400">Broader Operational Improvements</p>
          <h2
            id="process-improvement-projects-heading"
            className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
          >
            Process improvement &amp; Excel reporting track record
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Alongside developing Veloce Compliance for internal workflow support, my core process improvement work includes spreadsheet reporting automation, Power Pivot data modeling, and SLA visibility. All internal workplace tools remain confidential to their respective operations.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <p className="font-mono text-xs text-sky-400">{REPORTING_CASE_STUDY.subtitle}</p>
              <h3 className="text-xl font-bold tracking-tight text-slate-50">
                {REPORTING_CASE_STUDY.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                <span className="font-semibold text-slate-100">Challenge: </span>
                {REPORTING_CASE_STUDY.problem}
              </p>
              <p className="text-sm leading-relaxed text-slate-300">
                <span className="font-semibold text-slate-100">Improvement: </span>
                {REPORTING_CASE_STUDY.solution}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-800/80 bg-slate-800/60 lg:col-span-5">
              {REPORTING_CASE_STUDY.outcomes.map((item) => (
                <div key={item.label} className="flex flex-col justify-center bg-[#09101E] p-5">
                  <p className="font-mono text-lg font-medium text-sky-400 tabular-nums whitespace-nowrap">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-snug text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-800/70 md:grid-cols-2">
          {PROCESS_IMPROVEMENT_CAPABILITIES.map((cap, idx) => (
            <div key={cap.title} className="bg-[#0D1526] p-5">
              <p className="font-mono text-xs text-sky-400 tabular-nums">
                {String(idx + 1).padStart(2, '0')}.
              </p>
              <h3 className="mt-1.5 text-sm font-semibold text-slate-100">{cap.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{cap.detail}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-800/90 bg-[#0B1222] p-7 sm:flex-row sm:items-center">
          <div>
            <p className="text-base font-semibold text-slate-50">
              Interested in how Veloce Compliance or structured Excel reporting can support your operations?
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Explore the non-confidential reference prototype or reach out directly to discuss Business Operations, Process Improvement, or MIS roles.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={VELOCE_PROJECT.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              <span>Open Reference Prototype</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800/70 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Contact Virendra</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
