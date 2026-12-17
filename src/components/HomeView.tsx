import { useState } from 'react';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  KEY_METRICS,
  LANGUAGES,
  PROFILE,
  VALUE_PILLARS,
  VELOCE_PROJECT,
  type RoutePath,
} from '../data/portfolioData';

interface HomeViewProps {
  onNavigate: (route: RoutePath) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="space-y-24 pb-24">
      {/* Split Hero Section */}
      <section aria-labelledby="hero-heading" className="pt-8 md:pt-18">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-5 sm:space-y-6">
              <p className="text-sm font-medium text-sky-400">
                {PROFILE.heroKicker}
              </p>

              <h1
                id="hero-heading"
                className="max-w-2xl text-[2.2rem] font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.35rem]"
              >
                {PROFILE.heroHeadline}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {PROFILE.heroLead}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
              <button
                type="button"
                onClick={() => onNavigate('/experience')}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.cvPdfPath}
                download={PROFILE.cvDownloadFilename}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 bg-[#0D1526] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Studio Portrait Frame */}
          <div className="flex lg:col-span-5">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 sm:p-8">
              <div className="flex flex-1 items-center justify-center py-3 sm:py-4">
                <div className="relative h-56 w-56 overflow-hidden rounded-full border border-slate-700/80 bg-[#121D33] sm:h-68 sm:w-68">
                  {imageFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-center">
                      <span className="font-serif text-5xl font-medium text-sky-400">VB</span>
                      <span className="mt-2 text-xs text-slate-400">{PROFILE.fullName}</span>
                    </div>
                  ) : (
                    <img
                      src={PROFILE.avatarPath}
                      alt={`${PROFILE.fullName} — ${PROFILE.headlineTitle}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="h-full w-full scale-[1.12] object-cover object-center"
                    />
                  )}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-800/90 pt-5">
                <p className="text-base font-semibold text-slate-50">{PROFILE.fullName}</p>
                <p className="mt-1 text-sm text-slate-300">
                  Team Leader – Compliance &amp; Out-of-Hours Operations · QX Global Group
                </p>
                <p className="mt-2 font-mono text-xs text-slate-400">
                  Credentially · Power Query · Power Pivot · Excel Dashboards
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div
          aria-label="Key operational metrics"
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800/90 bg-slate-800/70 sm:grid-cols-2 lg:grid-cols-4"
        >
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="bg-[#0B1222] px-6 py-6">
              <p className="font-mono text-3xl font-medium tracking-tight text-sky-400 tabular-nums">
                {metric.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-100">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{metric.context}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlighted Experience Domains */}
      <section aria-labelledby="pillars-heading" className="border-t border-slate-800/80 pt-16">
        <div className="max-w-3xl space-y-3">
          <h2 id="pillars-heading" className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Core experience across four disciplines
          </h2>
          <p className="text-base leading-relaxed text-slate-400">
            Proven delivery across customer support, client communications, operations, and compliance—targeting Operations, Business Operations, Process Improvement, and Compliance Operations roles.
          </p>
        </div>

        <div
          data-testid="highlighted-domains-grid"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {VALUE_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0D1526] p-6"
            >
              <div>
                <p className="font-mono text-xs font-medium text-sky-400 tabular-nums">
                  {pillar.index}.
                </p>
                <h3 className="mt-3 text-lg font-semibold text-slate-50">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{pillar.summary}</p>
              </div>

              <p className="mt-6 border-t border-slate-800/80 pt-4 font-mono text-xs text-slate-400">
                {pillar.evidence}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Build: Veloce Compliance */}
      <section aria-labelledby="veloce-home-heading" className="border-t border-slate-800/80 pt-16">
        <div className="rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-7">
              <p className="font-mono text-xs text-sky-400">
                Featured Automation Tool · {VELOCE_PROJECT.year} · Built for Team Members to Top Management
              </p>
              <h2
                id="veloce-home-heading"
                className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
              >
                {VELOCE_PROJECT.name} — {VELOCE_PROJECT.tagline}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {VELOCE_PROJECT.summary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/projects')}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Specifications &amp; Benefits</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={VELOCE_PROJECT.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800/70 whitespace-nowrap shrink-0"
                >
                  <span>Open Live Tool</span>
                  <ExternalLink className="h-4 w-4 text-sky-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800/80 bg-slate-800/60 sm:grid-cols-2 lg:col-span-5">
              <div className="bg-[#09101E] p-5">
                <p className="font-mono text-lg font-medium text-sky-400 tabular-nums">7 Modules</p>
                <p className="mt-1 text-xs text-slate-400">WoW KPIs, Docs, Packages, Chasing &amp; DBS</p>
              </div>
              <div className="bg-[#09101E] p-5">
                <p className="font-mono text-lg font-medium text-sky-400 tabular-nums">7-Slide PPTX</p>
                <p className="mt-1 text-xs text-slate-400">Board-ready decks &amp; AES-256 CSV exports</p>
              </div>
              <div className="bg-[#09101E] p-5">
                <p className="font-mono text-lg font-medium text-sky-400 tabular-nums">4 Org Levels</p>
                <p className="mt-1 text-xs text-slate-400">Officers, Team Leads, Managers &amp; Execs</p>
              </div>
              <div className="bg-[#09101E] p-5">
                <p className="font-mono text-lg font-medium text-sky-400 tabular-nums">100% Local</p>
                <p className="mt-1 text-xs text-slate-400">On-device PIN lock &amp; offline desktop app</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Trajectory Preview */}
      <section aria-labelledby="trajectory-heading" className="border-t border-slate-800/80 pt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <h2 id="trajectory-heading" className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Career trajectory across UK &amp; India operations
            </h2>
            <p className="text-base text-slate-400">
              Five progressive roles spanning retail supervision, financial compliance audits, healthcare recruitment, and operations leadership.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/experience')}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sky-400 transition-colors duration-150 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore full timeline</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {EXPERIENCES.map((role) => (
            <div
              key={role.id}
              className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <div className="font-mono text-xs text-slate-400 tabular-nums md:col-span-3">
                {role.period}
              </div>
              <div className="md:col-span-5">
                <h3 className="text-base font-semibold text-slate-100">{role.role}</h3>
                <p className="mt-0.5 text-sm text-sky-400">{role.company}</p>
              </div>
              <div className="text-sm text-slate-400 md:col-span-4 md:text-right">
                {role.headlineMetric}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education, Certification & Languages Band */}
      <section aria-labelledby="credentials-heading" className="border-t border-slate-800/80 pt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 id="credentials-heading" className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Education, credentials &amp; languages
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sky-400 transition-colors duration-150 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View all 20 core skills</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800/90 bg-[#0D1526] p-6">
            <p className="text-xs font-medium text-slate-400">Education</p>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="mt-3">
                <h3 className="text-base font-semibold text-slate-100">{edu.degree}</h3>
                <p className="mt-1 text-sm text-slate-300">
                  {edu.institution}, {edu.location}
                </p>
                <p className="mt-2 font-mono text-xs text-slate-400 tabular-nums">Graduated {edu.year}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-[#0D1526] p-6">
            <p className="text-xs font-medium text-slate-400">Certifications &amp; Courses</p>
            <div className="mt-3 divide-y divide-slate-800/80">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="py-3 first:pt-0 last:pb-0">
                  <h3 className="text-sm font-semibold text-slate-100">{cert.title}</h3>
                  <p className="mt-0.5 text-xs text-slate-300">
                    {cert.issuer} · <span className="font-mono text-slate-400 tabular-nums">{cert.year}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-[#0D1526] p-6">
            <p className="text-xs font-medium text-slate-400">Languages</p>
            <div className="mt-3 space-y-2.5">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-semibold text-slate-100">{lang.name}</span>
                  <span className="text-xs text-slate-400">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
