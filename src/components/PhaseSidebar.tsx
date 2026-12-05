import { X } from 'lucide-react';
import { getAiBadgeClasses, getPhaseStats } from '../data/roadmapData';
import type { PhaseData, WorkspaceView } from '../types/roadmap';

interface PhaseSidebarProps {
  phases: PhaseData[];
  activePhaseId: string;
  activeView: WorkspaceView;
  cutStepsEnabled: Record<number, boolean>;
  isOpen: boolean;
  onSelectPhase: (phaseId: string) => void;
  onClose: () => void;
}

export function PhaseSidebar({
  phases,
  activePhaseId,
  activeView,
  cutStepsEnabled,
  isOpen,
  onSelectPhase,
  onClose,
}: PhaseSidebarProps) {
  const r = 11;
  const c = 2 * Math.PI * r;

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-zinc-ground-overlay lg:hidden"
          aria-hidden="true"
        />
      )}
      <aside
        aria-label="Roadmap Phases"
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 shrink-0 bg-surface border-r border-zinc-border flex flex-col min-h-screen transition-transform duration-200 ease-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-lg py-md border-b border-zinc-border flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <span className="font-mono text-mono-xs text-on-surface-variant uppercase tracking-wider">
              Sentinel Stepper
            </span>
            <span className="px-xs py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface-variant tabular-nums">
              Phases 0–8 + ∞
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close phases navigation"
            className="lg:hidden inline-flex items-center justify-center w-7 h-7 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <nav
          className="flex-1 p-sm flex flex-col gap-xs overflow-y-auto"
          aria-label="Phases 0 to 8 and Ongoing Track"
        >
          {phases.map((phase) => {
            const stats = getPhaseStats(phase, cutStepsEnabled);
            const isActive = phase.id === activePhaseId && activeView === 'phases';
            const offset = c - (stats.pct / 100) * c;
            const ringColor = stats.pct === 100 ? 'text-secondary' : 'text-primary';

            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => onSelectPhase(phase.id)}
                className={`w-full text-left px-md py-sm rounded flex items-center gap-md border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                  isActive
                    ? 'bg-surface-container-high border-zinc-highlight text-on-surface'
                    : 'bg-transparent border-transparent text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <div className="relative w-7 h-7 shrink-0 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 -rotate-90"
                    viewBox="0 0 28 28"
                    aria-hidden="true"
                  >
                    <circle
                      cx="14"
                      cy="14"
                      r={r}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="text-surface-container-highest"
                    />
                    <circle
                      cx="14"
                      cy="14"
                      r={r}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeDasharray={c.toFixed(2)}
                      strokeDashoffset={offset.toFixed(2)}
                      strokeLinecap="round"
                      className={ringColor}
                    />
                  </svg>
                  <span className="absolute font-mono text-mono-xs text-on-surface tabular-nums">
                    {phase.number}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-xs">
                    <span className="font-label text-label-sm truncate text-on-surface">
                      {phase.shortTitle}
                    </span>
                    <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums shrink-0">
                      {stats.pct}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-xs mt-0.5">
                    <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
                      {phase.duration}
                    </span>
                    <span
                      className={`inline-flex items-center px-1.5 py-0.5 rounded-sm border font-mono text-mono-xs truncate max-w-[110px] ${getAiBadgeClasses(
                        phase.aiModeVariant
                      )}`}
                    >
                      {phase.aiMode}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-md border-t border-zinc-border bg-zinc-ground-soft">
          <div className="flex items-center justify-between text-label-sm text-on-surface-variant mb-xs">
            <span className="font-label text-label-sm">6-Part Learning Loop</span>
            <span className="font-mono text-mono-xs text-on-surface tabular-nums">
              10–15 hrs/wk
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            Concepts → No-AI Labs → Build Sentinel → Explain-It → Evidence → 7–14d Transfer
          </p>
        </div>
      </aside>
    </>
  );
}
