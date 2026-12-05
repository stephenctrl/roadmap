import { useState } from 'react';
import { Check, Copy, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import {
  PDF_OUTLINES,
  PR_CHECKLIST_ITEMS,
  SECURITY_LEARNING_RULES,
} from '../data/roadmapData';
import type { DrawerTarget, PhaseData } from '../types/roadmap';

interface SecurityViewProps {
  phases: PhaseData[];
  securityVerified: Record<string, boolean>;
  prChecklist: Record<string, boolean>;
  securityRulesDone: Record<string, boolean>;
  onToggleSecurity: (phaseId: string) => void;
  onTogglePrItem: (itemId: string) => void;
  onToggleSecurityRule: (id: string) => void;
  onInspectTarget: (target: DrawerTarget) => void;
}

export function SecurityView({
  phases,
  securityVerified,
  prChecklist,
  securityRulesDone,
  onToggleSecurity,
  onTogglePrItem,
  onToggleSecurityRule,
  onInspectTarget,
}: SecurityViewProps) {
  const [copiedPr, setCopiedPr] = useState(false);

  const verifiedCount = phases.filter((p) => securityVerified[p.id]).length;
  const prDoneCount = PR_CHECKLIST_ITEMS.filter((i) => prChecklist[i.id]).length;
  const rulesDoneCount = SECURITY_LEARNING_RULES.filter(
    (r) => securityRulesDone[r.id]
  ).length;
  const securityMdBullets = PDF_OUTLINES.securityMd
    .split(' • ')
    .map((s) => s.replace(/\.$/, ''));

  async function handleCopyPrChecklist() {
    const md = PR_CHECKLIST_ITEMS.map(
      (item) => `- [${prChecklist[item.id] ? 'x' : ' '}] ${item.text}`
    ).join('\n');
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`### Sentinel PR Review Checklist\n${md}`);
      }
      setCopiedPr(true);
      setTimeout(() => setCopiedPr(false), 2000);
    } catch {
      setCopiedPr(false);
    }
  }

  return (
    <div className="flex flex-col gap-xl max-w-[1440px] mx-auto">
      <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-wrap items-center justify-between gap-md">
        <div className="flex flex-col gap-xs max-w-prose">
          <div className="flex items-center gap-sm">
            <ShieldCheck className="w-5 h-5 text-error" aria-hidden="true" />
            <h2 className="font-headline text-headline-lg text-on-surface">
              Security Thread (SECURITY.md • Phases 0–8 &amp; Ongoing)
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant">
            You do not need a security certification first, though a focused lab path (such as PortSwigger Web Security Academy alongside OWASP LLM Top 10) helps once Phase 2 works. Employers look for vulnerabilities you found, fixed and tested in your own system. Test only systems you own or have written permission to test.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-sm">
          <span className="px-md py-xs rounded-sm bg-secondary-tint border border-secondary-border font-mono text-mono-xs text-secondary tabular-nums">
            {verifiedCount} / {phases.length} Layers Verified
          </span>
          <span className="px-md py-xs rounded-sm bg-error-tint border border-error-border font-mono text-mono-xs text-error">
            OWASP API + LLM Top 10 + RA 10173
          </span>
        </div>
      </section>

      <section className="rounded-md bg-surface border border-zinc-border overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-border bg-surface-container-low font-mono text-mono-xs text-on-surface-variant uppercase">
              <th className="px-lg py-md">Phase</th>
              <th className="px-lg py-md">Deliverable</th>
              <th className="px-lg py-md">Learn &amp; Practice</th>
              <th className="px-lg py-md">Required Evidence</th>
              <th className="px-lg py-md text-right">Status &amp; Docs</th>
            </tr>
          </thead>
          <tbody>
            {phases.map((p) => {
              const verified = Boolean(securityVerified[p.id]);
              return (
                <tr
                  key={p.id}
                  className="border-b border-zinc-border hover:bg-surface-container-low transition-colors duration-150"
                >
                  <td className="px-lg py-md font-mono text-mono-xs text-primary whitespace-nowrap tabular-nums">
                    Phase {p.number}
                  </td>
                  <td className="px-lg py-md font-label text-label-lg text-on-surface min-w-[180px]">
                    {p.securityDeliverable.title}
                  </td>
                  <td className="px-lg py-md font-body text-body-sm text-on-surface-variant min-w-[240px]">
                    {p.securityDeliverable.practice}
                  </td>
                  <td className="px-lg py-md font-body text-body-sm text-on-surface min-w-[220px]">
                    {p.securityDeliverable.evidence}
                  </td>
                  <td className="px-lg py-md text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-xs">
                      <button
                        type="button"
                        onClick={() =>
                          onInspectTarget({ kind: 'security', phaseId: p.id })
                        }
                        aria-label={`Inspect security gate resources for Phase ${p.number}`}
                        className="inline-flex items-center gap-xs px-sm py-xs rounded border border-zinc-border bg-surface-container text-on-surface-variant hover:text-on-surface font-mono text-mono-xs cursor-pointer"
                      >
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        <span>Docs</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSecurity(p.id)}
                        className={`px-sm py-xs rounded border font-mono text-mono-xs transition-colors duration-150 cursor-pointer ${
                          verified
                            ? 'bg-secondary-tint text-secondary border-secondary-border'
                            : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface'
                        }`}
                      >
                        {verified ? 'Verified ✓' : 'Pending'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        {/* PR Review Checklist */}
        <section className="lg:col-span-7 rounded-md bg-surface border border-zinc-border overflow-hidden">
          <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex flex-wrap items-center justify-between gap-sm">
            <div className="flex items-center gap-sm">
              <h3 className="font-headline text-headline-md text-on-surface">
                PR Review Checklist (Every Sentinel Change)
              </h3>
              <span className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface-variant tabular-nums">
                {prDoneCount} / {PR_CHECKLIST_ITEMS.length}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyPrChecklist}
              className="inline-flex items-center gap-xs px-sm py-xs rounded bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface hover:bg-surface-container-high cursor-pointer"
            >
              {copiedPr ? (
                <>
                  <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                  <span className="text-secondary">Copied Markdown</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy as Markdown</span>
                </>
              )}
            </button>
          </header>
          <div className="divide-y divide-zinc-border">
            {PR_CHECKLIST_ITEMS.map((item, idx) => {
              const checked = Boolean(prChecklist[item.id]);
              return (
                <label
                  key={item.id}
                  className="px-xl py-md flex items-start gap-md cursor-pointer hover:bg-surface-container-low transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onTogglePrItem(item.id)}
                    className="mt-1 w-4 h-4 shrink-0 rounded-sm bg-zinc-ground border-zinc-border accent-emerald-500 cursor-pointer"
                  />
                  <span
                    className={`font-body text-body-sm ${
                      checked
                        ? 'line-through text-on-surface-variant'
                        : 'text-on-surface'
                    }`}
                  >
                    <span className="font-mono text-mono-xs text-on-surface-variant mr-xs">
                      0{idx + 1}.
                    </span>
                    {item.text}
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        {/* Right Column: SECURITY.md Outline + 7 Learning & Security Rules */}
        <div className="lg:col-span-5 flex flex-col gap-xl">
          <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
            <h3 className="font-headline text-headline-md text-on-surface">
              SECURITY.md Outline (From Page 40 Templates)
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Keep SECURITY.md living in the root of the Sentinel repository with these exact 7 sections:
            </p>
            <ol className="flex flex-col gap-xs">
              {securityMdBullets.map((line, i) => (
                <li
                  key={line}
                  className="px-md py-sm rounded bg-zinc-ground border border-zinc-border font-mono text-mono-xs text-on-surface flex items-start gap-sm"
                >
                  <span className="text-error shrink-0">0{i + 1}.</span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-md bg-surface border border-zinc-border overflow-hidden">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex flex-wrap items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <Lock className="w-4 h-4 text-error" aria-hidden="true" />
                <h3 className="font-headline text-title-md text-on-surface">
                  7 Rules That Protect Learning &amp; Security
                </h3>
              </div>
              <span className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface-variant tabular-nums">
                {rulesDoneCount} / {SECURITY_LEARNING_RULES.length}
              </span>
            </header>
            <div className="divide-y divide-zinc-border">
              {SECURITY_LEARNING_RULES.map((rule, idx) => {
                const checked = Boolean(securityRulesDone[rule.id]);
                return (
                  <label
                    key={rule.id}
                    className="px-xl py-md flex items-start gap-md cursor-pointer hover:bg-surface-container-low transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleSecurityRule(rule.id)}
                      className="mt-1 w-4 h-4 shrink-0 rounded-sm bg-zinc-ground border-zinc-border accent-emerald-500 cursor-pointer"
                    />
                    <span
                      className={`font-body text-body-sm ${
                        checked
                          ? 'line-through text-on-surface-variant'
                          : 'text-on-surface'
                      }`}
                    >
                      <span className="font-mono text-mono-xs text-error mr-xs">
                        0{idx + 1}.
                      </span>
                      {rule.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
