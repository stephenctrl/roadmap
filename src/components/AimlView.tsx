import { useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { AIML_FEATURES_DATA, PDF_OUTLINES } from '../data/roadmapData';
import type { AimlFeatureStatus } from '../types/roadmap';

interface AimlViewProps {
  aimlStatuses: Record<string, AimlFeatureStatus>;
  onChangeStatus: (id: string, status: AimlFeatureStatus) => void;
}

const STATUS_OPTIONS: AimlFeatureStatus[] = [
  'Not Started',
  'Baseline Built',
  'Beating Baseline',
  'Shipped',
];

function getStatusClasses(status: AimlFeatureStatus): string {
  if (status === 'Shipped') {
    return 'bg-secondary-tint text-secondary border-secondary-border';
  }
  if (status === 'Beating Baseline') {
    return 'bg-primary-tint text-primary border-primary-border';
  }
  if (status === 'Baseline Built') {
    return 'bg-amber-tint text-amber border-amber-border';
  }
  return 'bg-surface-container text-on-surface-variant border-zinc-border';
}

export function AimlView({ aimlStatuses, onChangeStatus }: AimlViewProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const counts = STATUS_OPTIONS.map((st) => ({
    status: st,
    count: AIML_FEATURES_DATA.filter(
      (f) => (aimlStatuses[f.id] ?? f.status) === st
    ).length,
  }));

  async function handleCopy(key: string, title: string, outline: string) {
    const bullets = outline
      .split(' • ')
      .map((s) => `- ${s.replace(/\.$/, '')}`)
      .join('\n');
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`### ${title}\n${bullets}`);
      }
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  }

  return (
    <div className="flex flex-col gap-xl max-w-[1440px] mx-auto">
      <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
        <div className="flex flex-wrap items-center justify-between gap-md">
          <h2 className="font-headline text-headline-lg text-on-surface">
            AI &amp; Machine Learning Features in Sentinel
          </h2>
          <span className="px-md py-xs rounded-sm bg-primary-tint border border-primary-border font-mono text-mono-xs text-primary">
            Models propose • Code validates • Humans approve
          </span>
        </div>
        <p className="font-body text-body-md text-on-surface-variant max-w-prose">
          Baselines before models: rule-based and statistical detectors first, deep learning in Phase 5 compared honestly on the same time-based split (including where it loses). Every feature has a baseline, a quantitative measurement, and a hard safety guardrail.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-sm pt-sm border-t border-zinc-border">
          {counts.map((c) => (
            <div
              key={c.status}
              className="rounded bg-zinc-ground border border-zinc-border px-md py-sm flex items-center justify-between"
            >
              <span className="font-mono text-mono-xs text-on-surface-variant">
                {c.status}
              </span>
              <span className="font-mono text-title-md text-on-surface tabular-nums">
                {c.count}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-md bg-surface border border-zinc-border overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-border bg-surface-container-low font-mono text-mono-xs text-on-surface-variant uppercase">
              <th className="px-lg py-md">#</th>
              <th className="px-lg py-md">Feature</th>
              <th className="px-lg py-md">Baseline to Beat</th>
              <th className="px-lg py-md">How Measured</th>
              <th className="px-lg py-md">Safety Rule</th>
              <th className="px-lg py-md">Phase</th>
              <th className="px-lg py-md text-right">Stage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-border">
            {AIML_FEATURES_DATA.map((f) => {
              const currentStatus = aimlStatuses[f.id] ?? f.status;
              return (
                <tr
                  key={f.id}
                  className="hover:bg-surface-container-low transition-colors duration-150"
                >
                  <td className="px-lg py-md font-mono text-mono-xs text-primary tabular-nums">
                    {f.num}
                  </td>
                  <td className="px-lg py-md font-label text-label-lg text-on-surface min-w-[200px]">
                    {f.name}
                  </td>
                  <td className="px-lg py-md font-body text-body-sm text-on-surface-variant min-w-[160px]">
                    {f.baseline}
                  </td>
                  <td className="px-lg py-md font-body text-body-sm text-on-surface-variant min-w-[220px]">
                    {f.measure}
                  </td>
                  <td className="px-lg py-md font-body text-body-sm text-on-surface min-w-[220px]">
                    {f.rule}
                  </td>
                  <td className="px-lg py-md whitespace-nowrap font-mono text-mono-xs text-secondary">
                    {f.phase}
                  </td>
                  <td className="px-lg py-md text-right whitespace-nowrap">
                    <select
                      aria-label={`Evaluation stage for ${f.name}`}
                      value={currentStatus}
                      onChange={(e) =>
                        onChangeStatus(f.id, e.target.value as AimlFeatureStatus)
                      }
                      className={`px-sm py-xs rounded border font-mono text-mono-xs focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer ${getStatusClasses(
                        currentStatus
                      )}`}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-surface text-on-surface">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* PDF Eval Report & Model Card Outlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-start">
        <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
          <div className="flex flex-wrap items-center justify-between gap-sm">
            <div className="flex items-center gap-sm">
              <FileText className="w-4 h-4 text-primary" aria-hidden="true" />
              <h3 className="font-headline text-headline-md text-on-surface">
                Eval Report Outline (Phase 4 &amp; Phase 5)
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopy('eval', 'Sentinel Eval Report', PDF_OUTLINES.evalReport)
              }
              className="inline-flex items-center gap-xs px-sm py-xs rounded bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface hover:bg-surface-container-high cursor-pointer"
            >
              {copiedKey === 'eval' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                  <span className="text-secondary">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Outline</span>
                </>
              )}
            </button>
          </div>
          <ul className="flex flex-col gap-xs">
            {PDF_OUTLINES.evalReport.split(' • ').map((item, idx) => (
              <li
                key={item}
                className="px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface flex items-start gap-sm"
              >
                <span className="font-mono text-mono-xs text-primary shrink-0">
                  0{idx + 1}.
                </span>
                <span>{item.replace(/\.$/, '')}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
          <div className="flex flex-wrap items-center justify-between gap-sm">
            <div className="flex items-center gap-sm">
              <FileText className="w-4 h-4 text-secondary" aria-hidden="true" />
              <h3 className="font-headline text-headline-md text-on-surface">
                Model Card Outline (Phase 5)
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopy('card', 'Sentinel Model Card', PDF_OUTLINES.modelCard)
              }
              className="inline-flex items-center gap-xs px-sm py-xs rounded bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface hover:bg-surface-container-high cursor-pointer"
            >
              {copiedKey === 'card' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                  <span className="text-secondary">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Outline</span>
                </>
              )}
            </button>
          </div>
          <ul className="flex flex-col gap-xs">
            {PDF_OUTLINES.modelCard.split(' • ').map((item, idx) => (
              <li
                key={item}
                className="px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface flex items-start gap-sm"
              >
                <span className="font-mono text-mono-xs text-secondary shrink-0">
                  0{idx + 1}.
                </span>
                <span>{item.replace(/\.$/, '')}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
