import { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import {
  EXPERIENCES,
  PROCESS_IMPROVEMENT_CAPABILITIES,
  REPORTING_CASE_STUDY,
  type ExperienceDomain,
} from '../data/portfolioData';
import { filterExperiences } from '../utils/portfolioLogic';

const DOMAIN_FILTERS: { id: ExperienceDomain; label: string }[] = [
  { id: 'all', label: 'All Roles (5)' },
  { id: 'compliance-operations', label: 'Compliance & Operations' },
  { id: 'recruitment', label: 'Recruitment' },
  { id: 'finance-retail', label: 'Finance & Retail' },
];

export function ExperienceView() {
  const [selectedDomain, setSelectedDomain] = useState<ExperienceDomain>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRoles = useMemo(
    () => filterExperiences(EXPERIENCES, selectedDomain, searchQuery),
    [selectedDomain, searchQuery]
  );

  const hasActiveFilters = selectedDomain !== 'all' || searchQuery.trim().length > 0;

  const handleReset = () => {
    setSelectedDomain('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-12 pb-24 pt-10 md:pt-14">
      {/* Page Header */}
      <section aria-labelledby="experience-heading" className="max-w-3xl space-y-3">
        <p className="text-sm font-medium text-sky-400">Professional Experience · 2010 – Present</p>
        <h1
          id="experience-heading"
          className="text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl"
        >
          15+ years of operations, compliance &amp; process improvement leadership
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Transferable experience across operations management, compliance documentation, audit coordination, customer service, Excel-based reporting automation, and team leadership across healthcare, financial services, recruitment, and retail.
        </p>
      </section>

      {/* Interactive Filter & Search Controls */}
      <section aria-label="Filter professional experience" className="space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter roles by domain"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/90 bg-[#0D1526] p-1"
          >
            {DOMAIN_FILTERS.map((filter) => {
              const isSelected = selectedDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedDomain(filter.id)}
                  aria-pressed={isSelected}
                  className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-50'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-88">
            <label htmlFor="experience-search" className="sr-only">
              Search roles, tools, or achievements
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="experience-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Power Pivot, SLA, Audit, SOP..."
              className="h-11 w-full rounded-xl border border-slate-800 bg-[#0D1526] pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <p data-testid="experience-count" className="font-mono tabular-nums">
            Showing {filteredRoles.length} of {EXPERIENCES.length} roles
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </section>

      {/* Editorial Career Timeline */}
      {filteredRoles.length === 0 ? (
        <div
          data-testid="experience-empty-state"
          className="rounded-2xl border border-slate-800/90 bg-[#0D1526] px-8 py-14 text-center"
        >
          <p className="text-base font-semibold text-slate-100">No matching experience records</p>
          <p className="mt-2 text-sm text-slate-400">
            No roles matched &ldquo;{searchQuery}&rdquo; in the selected category. Try a keyword like Power Pivot, SLA, Audit, or Credentially.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-400 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : (
        <ol className="divide-y divide-slate-800/80 border-y border-slate-800/80" data-testid="experience-list">
          {filteredRoles.map((item) => (
            <li key={item.id} className="py-10 first:pt-8">
              <article className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                {/* Left Chronology Column */}
                <div className="space-y-2 lg:col-span-4">
                  <p className="font-mono text-sm font-medium text-sky-400 tabular-nums">
                    {item.period}
                  </p>
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    {item.durationLabel} · {item.locationContext}
                  </p>
                  <p className="pt-1 text-xs text-slate-400">{item.domainLabel}</p>
                  {item.headlineMetric && (
                    <p className="pt-3 font-mono text-xs font-medium text-slate-200">
                      {item.headlineMetric}
                    </p>
                  )}
                </div>

                {/* Right Accomplishments Column */}
                <div className="space-y-5 lg:col-span-8">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                      {item.role}
                    </h2>
                    <p className="mt-1 text-base font-medium text-sky-400">{item.company}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">{item.summary}</p>

                  <ul className="space-y-3 text-sm leading-relaxed text-slate-200">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="pt-2 font-mono text-xs text-slate-400">
                    Focus areas: {item.systems.join(' · ')}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      )}

      {/* Operational Reporting Spotlight */}
      <section
        aria-labelledby="spotlight-heading"
        className="rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-xs text-sky-400">{REPORTING_CASE_STUDY.subtitle}</p>
            <h2 id="spotlight-heading" className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
              {REPORTING_CASE_STUDY.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              <span className="font-semibold text-slate-100">Challenge: </span>
              {REPORTING_CASE_STUDY.problem}
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              <span className="font-semibold text-slate-100">Solution: </span>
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
      </section>

      {/* General Process Improvement Experience */}
      <section aria-labelledby="process-improvement-exp-heading" className="space-y-6 pt-4">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-sky-400">Cross-Industry Process Improvement</p>
          <h2
            id="process-improvement-exp-heading"
            className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
          >
            Process improvement &amp; MIS reporting experience
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Practical process and reporting improvements delivered internally across day-to-day operations—focused on reducing repetitive manual work, validating operational information, and improving KPI visibility for teams and managers.
          </p>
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
      </section>
    </div>
  );
}
