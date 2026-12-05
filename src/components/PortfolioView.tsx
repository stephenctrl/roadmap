import { useState } from 'react';
import {
  BadgeCheck,
  Check,
  Compass,
  Copy,
  Database,
  Layers,
  Lock,
  Scissors,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  ARCHITECTURE_LAYERS,
  CONCEPT_MAP_AREAS,
  CUT_ORDER_STEPS,
  DATA_MODEL_TABLES,
  DESIGN_RULES,
  FEATURE_TIERS,
  JUNIOR_READINESS_CHECK,
  NEVER_CUT_ITEMS,
  NICHE_GUIDANCE,
  OLD_VS_SENTINEL,
  PDF_OUTLINES,
  PORTFOLIO_DELIVERABLES,
  PROGRESSIVE_ENDPOINTS,
  SENTINEL_NEVER_DOES,
  WHAT_CHANGED_V7,
} from '../data/roadmapData';
import type { GlobalStats } from '../types/roadmap';

interface PortfolioViewProps {
  portfolioDone: Record<string, boolean>;
  cutStepsEnabled: Record<number, boolean>;
  readinessDone: Record<string, boolean>;
  globalStats: GlobalStats;
  onTogglePortfolio: (id: string) => void;
  onToggleCutStep: (step: number) => void;
  onToggleReadiness: (id: string) => void;
}

type PortfolioSubTab = 'deliverables' | 'architecture' | 'readiness';

export function PortfolioView({
  portfolioDone,
  cutStepsEnabled,
  readinessDone,
  globalStats,
  onTogglePortfolio,
  onToggleCutStep,
  onToggleReadiness,
}: PortfolioViewProps) {
  const [subTab, setSubTab] = useState<PortfolioSubTab>('deliverables');
  const [copiedReadme, setCopiedReadme] = useState(false);

  const deliverablesCount = PORTFOLIO_DELIVERABLES.filter(
    (d) => portfolioDone[d.id]
  ).length;
  const activeCutsCount = CUT_ORDER_STEPS.filter(
    (s) => cutStepsEnabled[s.step]
  ).length;
  const readinessCount = JUNIOR_READINESS_CHECK.filter(
    (j) => readinessDone[j.id]
  ).length;

  async function handleCopyReadmeOutline() {
    const md = PDF_OUTLINES.portfolioReadme
      .split(' • ')
      .map((item) => `- [ ] ${item.replace(/\.$/, '')}`)
      .join('\n');
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`## Sentinel Portfolio README\n${md}`);
      }
      setCopiedReadme(true);
      setTimeout(() => setCopiedReadme(false), 1800);
    } catch {
      setCopiedReadme(false);
    }
  }

  return (
    <div className="flex flex-col gap-xl max-w-[1440px] mx-auto">
      <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
        <div className="flex flex-wrap items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Portfolio, System Blueprint &amp; Cut Order (v8 Spec)
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              The 90-second demo moment: break the lab fleet live → Sentinel detects it → ranked explanation cites exact metrics &amp; log lines → 1-tap rollback approval → service recovers → grounded postmortem draft.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-sm">
            <span className="px-md py-xs rounded-sm bg-secondary-tint border border-secondary-border font-mono text-mono-xs text-secondary">
              Apply for OJT/Internships after Phase 2 &amp; 3
            </span>
            <span className="px-md py-xs rounded-sm bg-amber-tint border border-amber-border font-mono text-mono-xs text-amber tabular-nums">
              Target Scope: {globalStats.minWeeksTarget}–{globalStats.maxWeeksTarget} wks
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Portfolio and specification views"
          className="inline-flex flex-wrap items-center gap-xs p-xs rounded-md bg-zinc-ground border border-zinc-border self-start"
        >
          <button
            role="tab"
            type="button"
            aria-selected={subTab === 'deliverables'}
            onClick={() => setSubTab('deliverables')}
            className={`px-md py-xs rounded font-label text-label-sm border transition-colors cursor-pointer ${
              subTab === 'deliverables'
                ? 'bg-surface-container-high text-on-surface border-zinc-highlight'
                : 'text-on-surface-variant border-transparent hover:text-on-surface hover:bg-surface-container'
            }`}
          >
            Deliverables &amp; Cut Order
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={subTab === 'architecture'}
            onClick={() => setSubTab('architecture')}
            className={`px-md py-xs rounded font-label text-label-sm border transition-colors cursor-pointer ${
              subTab === 'architecture'
                ? 'bg-surface-container-high text-on-surface border-zinc-highlight'
                : 'text-on-surface-variant border-transparent hover:text-on-surface hover:bg-surface-container'
            }`}
          >
            Sentinel Architecture, DB &amp; APIs
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={subTab === 'readiness'}
            onClick={() => setSubTab('readiness')}
            className={`px-md py-xs rounded font-label text-label-sm border transition-colors cursor-pointer ${
              subTab === 'readiness'
                ? 'bg-surface-container-high text-on-surface border-zinc-highlight'
                : 'text-on-surface-variant border-transparent hover:text-on-surface hover:bg-surface-container'
            }`}
          >
            Interview Check, Concept Map &amp; Niche
          </button>
        </div>
      </section>

      {subTab === 'deliverables' && (
        <>
          {/* 8 Portfolio Deliverables */}
          <section className="rounded-md bg-surface border border-zinc-border overflow-hidden">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex flex-wrap items-center justify-between gap-md">
              <div className="flex items-center gap-sm">
                <BadgeCheck className="w-5 h-5 text-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-on-surface">
                  8 Core Portfolio Deliverables
                </h3>
              </div>
              <span className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-secondary tabular-nums">
                {deliverablesCount} / {PORTFOLIO_DELIVERABLES.length} Ready
              </span>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-zinc-border">
              {PORTFOLIO_DELIVERABLES.map((item) => {
                const done = Boolean(portfolioDone[item.id]);
                return (
                  <label
                    key={item.id}
                    className="bg-surface p-lg flex items-start gap-md hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => onTogglePortfolio(item.id)}
                      className="mt-1 w-4 h-4 shrink-0 rounded-sm bg-zinc-ground border-zinc-border accent-emerald-500 cursor-pointer"
                    />
                    <div className="flex flex-col gap-xs min-w-0">
                      <div className="flex flex-wrap items-center gap-sm">
                        <span
                          className={`font-label text-label-lg ${
                            done
                              ? 'line-through text-on-surface-variant'
                              : 'text-on-surface'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="px-1.5 py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-primary">
                          {item.phase}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {item.proof}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Portfolio README Outline */}
          <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <h3 className="font-headline text-headline-md text-on-surface">
                Portfolio README Outline (Page 40 Template)
              </h3>
              <button
                type="button"
                onClick={handleCopyReadmeOutline}
                className="inline-flex items-center gap-xs px-sm py-xs rounded bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface hover:bg-surface-container-high cursor-pointer"
              >
                {copiedReadme ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                    <span className="text-secondary">Copied Markdown</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Checklist</span>
                  </>
                )}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-sm">
              {PDF_OUTLINES.portfolioReadme.split(' • ').map((item, i) => (
                <div
                  key={item}
                  className="p-md rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface flex items-start gap-sm"
                >
                  <span className="font-mono text-mono-xs text-primary shrink-0">
                    0{i + 1}.
                  </span>
                  <span>{item.replace(/\.$/, '')}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Cut Order Scope Trimmer + Never Cut */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-start">
            <article className="rounded-md bg-surface border border-zinc-border overflow-hidden flex flex-col">
              <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex flex-wrap items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <Scissors className="w-4 h-4 text-amber" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Section 9 Cut-Order Scope Trimmer
                  </h3>
                </div>
                <span className="font-mono text-mono-xs text-amber tabular-nums">
                  {activeCutsCount} cuts active • Baseline 45–61 wks → {globalStats.minWeeksTarget}–{globalStats.maxWeeksTarget} wks
                </span>
              </header>
              <p className="px-xl py-sm bg-zinc-ground border-b border-zinc-border font-body text-body-sm text-on-surface-variant">
                Toggling a cut dynamically adjusts the target week range and dims corresponding trimmable milestones on the Roadmap Graph without altering Never-Cut safety requirements.
              </p>
              <div className="divide-y divide-zinc-border">
                {CUT_ORDER_STEPS.map((c) => {
                  const enabled = Boolean(cutStepsEnabled[c.step]);
                  return (
                    <label
                      key={c.step}
                      className="px-xl py-md flex items-start gap-md hover:bg-surface-container-low transition-colors cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={() => onToggleCutStep(c.step)}
                        className="mt-1 w-4 h-4 shrink-0 rounded-sm bg-zinc-ground border-zinc-border accent-amber-500 cursor-pointer"
                      />
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex flex-wrap items-center justify-between gap-sm">
                          <span
                            className={`font-label text-label-lg ${
                              enabled ? 'text-amber' : 'text-on-surface'
                            }`}
                          >
                            {c.label}
                          </span>
                          <span className="px-sm py-0.5 rounded-sm bg-amber-tint border border-amber-border font-mono text-mono-xs text-amber tabular-nums shrink-0">
                            -{c.weeksSavedMin}–{c.weeksSavedMax} wks
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {c.detail}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </article>

            <article className="rounded-md bg-surface border border-zinc-border overflow-hidden flex flex-col">
              <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <Lock className="w-4 h-4 text-secondary" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Never Cut (Core Learning &amp; Safety)
                  </h3>
                </div>
                <span className="px-sm py-0.5 rounded-sm bg-secondary-tint border border-secondary-border font-mono text-mono-xs text-secondary">
                  LOCKED
                </span>
              </header>
              <div className="divide-y divide-zinc-border">
                {NEVER_CUT_ITEMS.map((item) => (
                  <div key={item} className="px-xl py-md flex items-center gap-md">
                    <BadgeCheck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                    <span className="font-body text-body-md text-on-surface">{item}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </>
      )}

      {subTab === 'architecture' && (
        <div className="flex flex-col gap-xl">
          {/* Old Process vs With Sentinel + Never Does + Feature Tiers */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <section className="lg:col-span-7 rounded-md bg-surface border border-zinc-border overflow-x-auto">
              <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Section 2: Old Process vs With Sentinel
                </h3>
              </header>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-border bg-zinc-ground font-mono text-mono-xs text-on-surface-variant uppercase">
                    <th className="px-lg py-sm">Old Process</th>
                    <th className="px-lg py-sm">With Sentinel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-border">
                  {OLD_VS_SENTINEL.map((row) => (
                    <tr key={row.oldProcess}>
                      <td className="px-lg py-md font-body text-body-sm text-on-surface-variant">
                        {row.oldProcess}
                      </td>
                      <td className="px-lg py-md font-body text-body-sm text-on-surface">
                        {row.withSentinel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <div className="lg:col-span-5 flex flex-col gap-xl">
              <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
                <div className="flex items-center gap-sm">
                  <ShieldAlert className="w-4 h-4 text-error" aria-hidden="true" />
                  <h3 className="font-headline text-title-md text-on-surface">
                    What Sentinel Never Does
                  </h3>
                </div>
                <ul className="flex flex-col gap-xs">
                  {SENTINEL_NEVER_DOES.map((rule) => (
                    <li
                      key={rule}
                      className="px-md py-sm rounded bg-error-tint-soft border border-error-border font-body text-body-sm text-on-surface"
                    >
                      {rule}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
                <h3 className="font-headline text-title-md text-on-surface">
                  Feature Tiers
                </h3>
                <div className="flex flex-col gap-sm">
                  {FEATURE_TIERS.map((ft) => (
                    <div
                      key={ft.tier}
                      className="p-md rounded bg-zinc-ground border border-zinc-border flex flex-col gap-1"
                    >
                      <span className="font-mono text-mono-xs text-primary">
                        {ft.tier}
                      </span>
                      <span className="font-body text-body-sm text-on-surface">
                        {ft.scope}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* 11-Layer System Architecture */}
          <section className="rounded-md bg-surface border border-zinc-border overflow-x-auto">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center gap-sm">
              <Layers className="w-4 h-4 text-primary" aria-hidden="true" />
              <h3 className="font-headline text-headline-md text-on-surface">
                Section 3: System Architecture (11 Layers)
              </h3>
            </header>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-border bg-zinc-ground font-mono text-mono-xs text-on-surface-variant uppercase">
                  <th className="px-lg py-sm">Layer</th>
                  <th className="px-lg py-sm">Technology</th>
                  <th className="px-lg py-sm">Responsibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-border">
                {ARCHITECTURE_LAYERS.map((l) => (
                  <tr key={l.layer} className="hover:bg-surface-container-low">
                    <td className="px-lg py-md font-label text-label-lg text-primary whitespace-nowrap">
                      {l.layer}
                    </td>
                    <td className="px-lg py-md font-mono text-mono-xs text-on-surface min-w-[220px]">
                      {l.technology}
                    </td>
                    <td className="px-lg py-md font-body text-body-sm text-on-surface-variant">
                      {l.responsibility}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 14-Table Data Model */}
          <section className="rounded-md bg-surface border border-zinc-border overflow-x-auto">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center gap-sm">
              <Database className="w-4 h-4 text-secondary" aria-hidden="true" />
              <h3 className="font-headline text-headline-md text-on-surface">
                Data Model (14 Core Tables)
              </h3>
            </header>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-border bg-zinc-ground font-mono text-mono-xs text-on-surface-variant uppercase">
                  <th className="px-lg py-sm">Table Group</th>
                  <th className="px-lg py-sm">Key Columns</th>
                  <th className="px-lg py-sm whitespace-nowrap">Added In</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-border">
                {DATA_MODEL_TABLES.map((t) => (
                  <tr key={t.table} className="hover:bg-surface-container-low">
                    <td className="px-lg py-md font-mono text-mono-xs text-on-surface min-w-[200px]">
                      {t.table}
                    </td>
                    <td className="px-lg py-md font-body text-body-sm text-on-surface-variant">
                      {t.keyColumns}
                    </td>
                    <td className="px-lg py-md font-mono text-mono-xs text-secondary whitespace-nowrap">
                      {t.addedIn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 9 Design Rules & Progressive Endpoints */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <section className="lg:col-span-7 rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
              <h3 className="font-headline text-headline-md text-on-surface">
                9 System Design Rules
              </h3>
              <ol className="flex flex-col gap-xs">
                {DESIGN_RULES.map((rule, idx) => (
                  <li
                    key={rule}
                    className="px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface flex items-start gap-sm"
                  >
                    <span className="font-mono text-mono-xs text-primary shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="lg:col-span-5 rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
              <h3 className="font-headline text-headline-md text-on-surface">
                Progressive API Endpoints
              </h3>
              <ul className="flex flex-col gap-xs">
                {PROGRESSIVE_ENDPOINTS.map((ep) => (
                  <li
                    key={ep}
                    className="px-md py-xs rounded bg-zinc-ground border border-zinc-border font-mono text-mono-xs text-secondary"
                  >
                    {ep}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}

      {subTab === 'readiness' && (
        <div className="flex flex-col gap-xl">
          {/* Junior Interview Readiness Check */}
          <section className="rounded-md bg-surface border border-zinc-border overflow-hidden">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex flex-wrap items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <BadgeCheck className="w-5 h-5 text-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-on-surface">
                  Section 10: Junior Interview Readiness Check (9 Dimensions)
                </h3>
              </div>
              <span className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-secondary tabular-nums">
                {readinessCount} / {JUNIOR_READINESS_CHECK.length} Ready
              </span>
            </header>
            <div className="divide-y divide-zinc-border">
              {JUNIOR_READINESS_CHECK.map((item) => {
                const checked = Boolean(readinessDone[item.id]);
                return (
                  <label
                    key={item.id}
                    className="px-xl py-md flex items-start gap-md hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleReadiness(item.id)}
                      className="mt-1 w-4 h-4 shrink-0 rounded-sm bg-zinc-ground border-zinc-border accent-emerald-500 cursor-pointer"
                    />
                    <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-12 gap-sm">
                      <span
                        className={`md:col-span-4 font-label text-label-lg ${
                          checked
                            ? 'line-through text-on-surface-variant'
                            : 'text-on-surface'
                        }`}
                      >
                        {item.canYou}
                      </span>
                      <span className="md:col-span-8 font-body text-body-sm text-on-surface-variant">
                        <strong className="text-on-surface">Evidence:</strong>{' '}
                        {item.evidence}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Concept Map (11 Skill Areas) */}
          <section className="rounded-md bg-surface border border-zinc-border overflow-x-auto">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low">
              <h3 className="font-headline text-headline-md text-on-surface">
                Section 4: Concept Map (11 Core SWE Skill Areas)
              </h3>
            </header>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-border bg-zinc-ground font-mono text-mono-xs text-on-surface-variant uppercase">
                  <th className="px-lg py-sm">Skill Area</th>
                  <th className="px-lg py-sm">Core Concepts</th>
                  <th className="px-lg py-sm whitespace-nowrap">Taught In</th>
                  <th className="px-lg py-sm">Proved By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-border">
                {CONCEPT_MAP_AREAS.map((area) => (
                  <tr key={area.skillArea} className="hover:bg-surface-container-low">
                    <td className="px-lg py-md font-label text-label-lg text-primary whitespace-nowrap">
                      {area.skillArea}
                    </td>
                    <td className="px-lg py-md font-body text-body-sm text-on-surface">
                      {area.coreConcepts}
                    </td>
                    <td className="px-lg py-md font-mono text-mono-xs text-secondary whitespace-nowrap">
                      {area.taughtIn}
                    </td>
                    <td className="px-lg py-md font-body text-body-sm text-on-surface-variant">
                      {area.provedBy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Choose a Niche Later + What Changed from v7 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-start">
            <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
              <div className="flex items-center gap-sm">
                <Compass className="w-4 h-4 text-amber" aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-on-surface">
                  Section 11: Choose a Niche Later
                </h3>
              </div>
              <div className="rounded bg-zinc-ground border border-zinc-border p-md flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-amber uppercase">
                  Postpone
                </span>
                <p className="font-body text-body-sm text-on-surface">
                  {NICHE_GUIDANCE.postpone}
                </p>
              </div>
              <div className="rounded bg-error-tint-soft border border-error-border p-md flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-error uppercase">
                  Avoid
                </span>
                <p className="font-body text-body-sm text-on-surface">
                  {NICHE_GUIDANCE.avoid}
                </p>
              </div>
              <div className="rounded bg-secondary-tint-soft border border-secondary-border p-md flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-secondary uppercase">
                  Small Experiments (2–3 Weeks, Only After Phase 6 or 7)
                </span>
                <p className="font-body text-body-sm text-on-surface">
                  {NICHE_GUIDANCE.smallExperiments}
                </p>
              </div>
            </section>

            <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
              <div className="flex items-center gap-sm">
                <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-on-surface">
                  Section 1: What Changed From v7
                </h3>
              </div>
              <div className="flex flex-col gap-sm">
                {WHAT_CHANGED_V7.map((item) => (
                  <div
                    key={item.change}
                    className="p-md rounded bg-zinc-ground border border-zinc-border flex flex-col gap-1"
                  >
                    <span className="font-label text-label-sm text-primary">
                      {item.change}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {item.why}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
