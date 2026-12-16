import { useState } from 'react';
import { ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  VELOCE_PROJECT,
  type OrganizationalTierId,
  type RoutePath,
} from '../data/portfolioData';

interface ProjectsViewProps {
  onNavigate: (route: RoutePath) => void;
}

export function ProjectsView({ onNavigate }: ProjectsViewProps) {
  const [activeTierId, setActiveTierId] = useState<OrganizationalTierId>('team-members');

  const activeTier =
    VELOCE_PROJECT.organizationalTiers.find((tier) => tier.id === activeTierId) ??
    VELOCE_PROJECT.organizationalTiers[0];

  return (
    <div className="space-y-16 pb-24 pt-10 md:pt-14">
      {/* Project Hero */}
      <section aria-labelledby="projects-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="space-y-4 lg:col-span-8">
          <p className="font-mono text-xs text-sky-400">
            Featured Build · {VELOCE_PROJECT.year} · {VELOCE_PROJECT.domain}
          </p>
          <h1
            id="projects-heading"
            className="text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl"
          >
            {VELOCE_PROJECT.name}: {VELOCE_PROJECT.tagline}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-300">
            {VELOCE_PROJECT.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
          <a
            href={VELOCE_PROJECT.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap shrink-0"
          >
            <span>Open Live Tool</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Value Across Every Organizational Level (Team Member -> Top Management) */}
      <section
        aria-labelledby="org-tiers-heading"
        className="space-y-6 border-t border-slate-800/80 pt-14"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <h2
              id="org-tiers-heading"
              className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
            >
              Built for every stage — from team member to top management
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">
              Select a role level below to see how one local workbook upload powers daily clinician chasing, team KPIs, client audit readiness, and executive board decks.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Organizational stages supported by Veloce Compliance"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/90 bg-[#0D1526] p-1"
          >
            {VELOCE_PROJECT.organizationalTiers.map((tier) => {
              const isSelected = tier.id === activeTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTierId(tier.id)}
                  className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-50'
                  }`}
                >
                  {tier.roleLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          data-testid="tier-detail-panel"
          className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 sm:p-8 lg:grid-cols-12"
        >
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-xs text-sky-400">{activeTier.stageLabel}</p>
            <h3 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
              {activeTier.headline}
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              <span className="font-semibold text-slate-100">Operational Bottleneck: </span>
              {activeTier.challenge}
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              <span className="font-semibold text-slate-100">How Veloce Helps: </span>
              {activeTier.howItHelps}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-[#09101E] p-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-slate-400">Key Outputs at This Stage</p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-200">
                {activeTier.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 border-t border-slate-800/80 pt-4 font-mono text-xs text-slate-400">
              Single source workbook · Zero duplicate reporting
            </p>
          </div>
        </div>
      </section>

      {/* Short Benefits & Core Features */}
      <section
        aria-labelledby="benefits-features-heading"
        className="grid grid-cols-1 gap-10 border-t border-slate-800/80 pt-14 lg:grid-cols-12"
      >
        <div className="space-y-6 lg:col-span-6">
          <div>
            <h2
              id="benefits-features-heading"
              className="text-2xl font-bold tracking-tight text-slate-50"
            >
              Core benefits in brief
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Designed from 15+ years of real healthcare compliance workflows to remove friction at every step.
            </p>
          </div>

          <div className="divide-y divide-slate-800/80 border-y border-slate-800/80">
            {VELOCE_PROJECT.shortBenefits.map((benefit) => (
              <div key={benefit.title} className="py-4">
                <h3 className="text-base font-semibold text-slate-100">{benefit.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{benefit.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-50">
              Key platform features
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              End-to-end automation from spreadsheet ingestion through encrypted audit and board exports.
            </p>
          </div>

          <ul className="space-y-3.5 rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 text-sm leading-relaxed text-slate-200">
            {VELOCE_PROJECT.keyFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 Integrated Workspace Modules */}
      <section aria-labelledby="modules-heading" className="space-y-6 border-t border-slate-800/80 pt-14">
        <div className="max-w-2xl space-y-2">
          <h2 id="modules-heading" className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            7 integrated compliance workspace modules
          </h2>
          <p className="text-sm text-slate-400">
            Every tab in Veloce Compliance updates simultaneously from the uploaded workbook.
          </p>
        </div>

        <div
          data-testid="veloce-modules-grid"
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-800/70 sm:grid-cols-2 lg:grid-cols-3"
        >
          {VELOCE_PROJECT.modules.map((mod, idx) => (
            <article
              key={mod.index}
              className={`bg-[#0D1526] p-6 ${
                idx === VELOCE_PROJECT.modules.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <p className="font-mono text-xs text-sky-400 tabular-nums">
                {mod.index}. · {mod.subtitle}
              </p>
              <h3 className="mt-2 text-base font-semibold text-slate-50">{mod.name}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
                {mod.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Specification & Security Requirements */}
      <section aria-labelledby="specs-heading" className="space-y-6 border-t border-slate-800/80 pt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <h2 id="specs-heading" className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Specification &amp; security requirements
            </h2>
            <p className="text-sm text-slate-400">
              Engineered for strict healthcare privacy, zero external data transmission, and zero-IT-overhead deployment.
            </p>
          </div>
          <p className="inline-flex items-center gap-2 font-mono text-xs text-sky-400">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Zero-Server Local Architecture</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-800/70 md:grid-cols-2">
          {VELOCE_PROJECT.specifications.map((spec) => (
            <div key={spec.label} className="bg-[#0D1526] p-6">
              <p className="text-xs font-medium text-slate-400">{spec.label}</p>
              <p className="mt-1.5 font-mono text-sm font-medium text-sky-400">{spec.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{spec.detail}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-800/90 bg-[#0B1222] p-7 sm:flex-row sm:items-center">
          <div>
            <p className="text-base font-semibold text-slate-50">
              Want a walkthrough of Veloce Compliance or custom operational automation?
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Explore the live tool with its built-in sample dataset, or reach out directly to discuss implementation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={VELOCE_PROJECT.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              <span>Launch Live Tool</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800/70 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discuss Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
