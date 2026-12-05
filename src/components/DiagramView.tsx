import { Check } from 'lucide-react';
import {
  getAiBadgeClasses,
  getPhaseStats,
  getPriorityBadgeClasses,
} from '../data/roadmapData';
import type {
  DiagramFilter,
  DrawerTarget,
  GlobalStats,
  ItemStatus,
  PhaseData,
  WorkspaceView,
} from '../types/roadmap';

interface DiagramViewProps {
  phases: PhaseData[];
  activePhaseId: string;
  diagramFilter: DiagramFilter;
  globalStats: GlobalStats;
  securityVerified: Record<string, boolean>;
  noAiPassed: Record<string, boolean>;
  cutStepsEnabled: Record<number, boolean>;
  onChangeFilter: (filter: DiagramFilter) => void;
  onSwitchSubView: (view: WorkspaceView) => void;
  onOpenPhase: (phaseId: string) => void;
  onCycleItemStatus: (
    kind: 'concept' | 'lab' | 'milestone',
    phaseId: string,
    itemId: string
  ) => void;
  onToggleGate: (kind: 'security' | 'noai', phaseId: string) => void;
  onInspectTarget: (target: DrawerTarget) => void;
}

const DIAGRAM_FILTERS: { id: DiagramFilter; label: string }[] = [
  { id: 'all', label: 'All Phases (0–8 + ∞)' },
  { id: 'active', label: 'In Progress & Next' },
  { id: 'completed', label: 'Completed' },
];

export function StatusNodeIcon({
  status,
  size = 'sm',
}: {
  status: ItemStatus;
  size?: 'sm' | 'md';
}) {
  const dim = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  if (status === 'completed') {
    return (
      <span
        className={`${dim} rounded-full bg-secondary-tint border border-secondary-border text-secondary inline-flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <Check className="w-2.5 h-2.5 stroke-[3]" />
      </span>
    );
  }
  if (status === 'in_progress') {
    return (
      <span
        className={`${dim} rounded-full bg-amber-tint border border-amber-border inline-flex items-center justify-center shrink-0 shadow-[0_0_8px_rgba(255,185,95,0.45)]`}
        aria-hidden="true"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-amber" />
      </span>
    );
  }
  return (
    <span
      className={`${dim} rounded-full bg-surface-container-high border border-zinc-border inline-flex items-center justify-center shrink-0`}
      aria-hidden="true"
    />
  );
}

export function DiagramView({
  phases,
  activePhaseId,
  diagramFilter,
  globalStats,
  securityVerified,
  noAiPassed,
  cutStepsEnabled,
  onChangeFilter,
  onSwitchSubView,
  onOpenPhase,
  onCycleItemStatus,
  onToggleGate,
  onInspectTarget,
}: DiagramViewProps) {
  const visiblePhases = phases.filter((p) => {
    const s = getPhaseStats(p, cutStepsEnabled);
    if (diagramFilter === 'active') return s.pct < 100;
    if (diagramFilter === 'completed') return s.pct === 100;
    return true;
  });

  return (
    <div className="flex flex-col gap-xl max-w-[1480px] mx-auto">
      {/* Top Diagram Header + Legend + View Mode Switch */}
      <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-lg">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-lg">
          <div className="flex flex-col gap-xs max-w-prose">
            <div className="flex flex-wrap items-center gap-sm">
              <span className="px-sm py-xs rounded-sm bg-primary-tint border border-primary-border font-mono text-mono-xs text-primary">
                VISUAL PROGRESS TREE
              </span>
              <span className="px-sm py-xs rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface-variant tabular-nums">
                {globalStats.done} / {globalStats.total} items done ({globalStats.pct}%)
              </span>
              <div className="inline-flex items-center gap-xs p-0.5 rounded bg-zinc-ground border border-zinc-border">
                <button
                  type="button"
                  onClick={() => onSwitchSubView('graph')}
                  className="px-sm py-0.5 rounded-sm bg-surface-container-high text-on-surface font-mono text-mono-xs cursor-pointer"
                >
                  Visual Graph
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchSubView('phases')}
                  className="px-sm py-0.5 rounded-sm text-on-surface-variant hover:text-on-surface font-mono text-mono-xs cursor-pointer"
                >
                  Phase Detail
                </button>
              </div>
            </div>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Sentinel Learning &amp; Build Roadmap Graph
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Click any circular status icon to cycle{' '}
              <span className="font-mono text-mono-xs text-on-surface">
                Not Started → In Progress → Completed
              </span>
              . Click any item text or gate pill to inspect details and link resources, or click a central Phase card for its full 6-part deep dive.
            </p>
          </div>

          <div className="rounded bg-zinc-ground border border-zinc-border p-md flex flex-col gap-xs shrink-0 min-w-[250px]">
            <span className="font-mono text-mono-xs text-on-surface-variant uppercase tracking-wider mb-xs">
              3-State Node Legend
            </span>
            <div className="flex items-center gap-sm font-body text-body-sm text-on-surface">
              <StatusNodeIcon status="completed" />
              <span>Completed / Verified</span>
            </div>
            <div className="flex items-center gap-sm font-body text-body-sm text-on-surface">
              <StatusNodeIcon status="in_progress" />
              <span>In Progress (Active Focus)</span>
            </div>
            <div className="flex items-center gap-sm font-body text-body-sm text-on-surface">
              <StatusNodeIcon status="not_started" />
              <span>Not Started / Queued</span>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-md pt-sm border-t border-zinc-border">
          <div className="flex flex-wrap items-center gap-sm">
            <span className="font-mono text-mono-xs text-on-surface-variant uppercase mr-xs">
              View:
            </span>
            {DIAGRAM_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => onChangeFilter(f.id)}
                className={`px-md py-xs rounded font-label text-label-sm border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0 cursor-pointer ${
                  diagramFilter === f.id
                    ? 'bg-primary-container text-on-primary-container border-primary-border'
                    : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-mono-xs text-on-surface-variant">
            Left: Concepts &amp; No-AI Labs • Center: Phase Spine • Right: Build Sentinel &amp; Gates
          </span>
        </div>
      </section>

      {/* 3-Column Visual Spine + Branching Graph */}
      <section className="relative flex flex-col gap-0 py-md">
        {visiblePhases.length === 0 ? (
          <div className="rounded-md bg-surface border border-zinc-border p-xl text-center font-body text-body-md text-on-surface-variant">
            No phases match the current diagram filter.
          </div>
        ) : (
          visiblePhases.map((phase, idx) => {
            const s = getPhaseStats(phase, cutStepsEnabled);
            const isCurrent = phase.id === activePhaseId;
            const secDone = Boolean(securityVerified[phase.id]);
            const noAiDone = Boolean(noAiPassed[phase.id]);
            const isDone = s.pct === 100;
            const isActiveOrStarted =
              isCurrent || s.done > 0 || s.inProgress > 0;

            const spineBorderClass = isDone
              ? 'border-secondary bg-surface'
              : isActiveOrStarted
              ? 'border-zinc-highlight bg-surface'
              : 'border-zinc-border bg-surface';

            const leftDoneCount =
              phase.concepts.filter((c) => c.status === 'completed').length +
              phase.labs.filter((l) => l.status === 'completed').length;
            const leftTotalCount = phase.concepts.length + phase.labs.length;

            const activeMilestones = phase.milestones.filter(
              (m) => !(m.cutStep && cutStepsEnabled[m.cutStep])
            );
            const rightDoneCount = activeMilestones.filter(
              (m) => m.status === 'completed'
            ).length;
            const rightTotalCount = activeMilestones.length;

            const resCountFor = (targetId: string) =>
              phase.resources.filter((r) => r.targetId === targetId).length;

            const isLast = idx === visiblePhases.length - 1;

            return (
              <div key={phase.id} className="relative flex flex-col">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-sm lg:gap-0 items-center">
                  {/* LEFT BRANCH: CONCEPTS & NO-AI LABS */}
                  <div className="lg:col-span-4 min-w-0 flex items-center order-2 lg:order-1 pl-md lg:pl-0 border-l lg:border-l-0 border-zinc-border ml-sm lg:ml-0">
                    <div className="w-full min-w-0 flex items-center">
                      <div
                        className="lg:hidden w-4 border-t border-dashed border-outline shrink-0 -ml-md mr-xs"
                        aria-hidden="true"
                      />
                      <div className="flex-1 min-w-0 rounded-md bg-surface border border-zinc-border p-md flex flex-col gap-sm">
                        <div className="flex items-center justify-between gap-sm pb-xs border-b border-zinc-border">
                          <span className="font-mono text-mono-xs text-primary uppercase tracking-wider truncate">
                            CONCEPTS &amp; NO-AI LABS
                          </span>
                          <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums shrink-0">
                            {leftDoneCount}/{leftTotalCount}
                          </span>
                        </div>

                        <div className="flex flex-col gap-xs min-w-0">
                          {phase.concepts.map((c) => {
                            const rc = resCountFor(c.id);
                            return (
                              <div
                                key={c.id}
                                className="w-full min-w-0 rounded border border-zinc-border bg-surface-container-low hover:bg-surface-container flex items-center gap-sm px-sm py-xs transition-colors duration-150"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    onCycleItemStatus('concept', phase.id, c.id)
                                  }
                                  aria-label={`Cycle status for concept: ${c.title}`}
                                  title="Click to cycle status: Not Started → In Progress → Completed"
                                  className="shrink-0 p-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                                >
                                  <StatusNodeIcon status={c.status} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onInspectTarget({
                                      kind: 'concept',
                                      phaseId: phase.id,
                                      itemId: c.id,
                                    })
                                  }
                                  className="min-w-0 flex-1 text-left flex items-center justify-between gap-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded cursor-pointer"
                                >
                                  <span
                                    className={`font-body text-body-sm truncate min-w-0 ${
                                      c.status === 'completed'
                                        ? 'line-through text-on-surface-variant'
                                        : 'text-on-surface'
                                    }`}
                                  >
                                    {c.title}
                                  </span>
                                  {rc > 0 && (
                                    <span className="font-mono text-mono-xs text-primary shrink-0 tabular-nums">
                                      {rc}
                                    </span>
                                  )}
                                </button>
                              </div>
                            );
                          })}

                          {phase.labs.map((l, li) => {
                            const rc = resCountFor(l.id);
                            return (
                              <div
                                key={l.id}
                                className="w-full min-w-0 rounded border border-amber-border bg-amber-tint-soft hover:bg-amber-tint flex items-center gap-sm px-sm py-xs transition-colors duration-150"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    onCycleItemStatus('lab', phase.id, l.id)
                                  }
                                  aria-label={`Cycle status for Lab ${li + 1}: ${l.title}`}
                                  title="Click to cycle status: Not Started → In Progress → Completed"
                                  className="shrink-0 p-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber cursor-pointer"
                                >
                                  <StatusNodeIcon status={l.status} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onInspectTarget({
                                      kind: 'lab',
                                      phaseId: phase.id,
                                      itemId: l.id,
                                    })
                                  }
                                  className="min-w-0 flex-1 text-left flex items-center gap-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber rounded cursor-pointer"
                                >
                                  <span className="font-mono text-mono-xs text-amber shrink-0">
                                    LAB {li + 1}
                                  </span>
                                  <span
                                    className={`font-body text-body-sm truncate min-w-0 flex-1 ${
                                      l.status === 'completed'
                                        ? 'line-through text-on-surface-variant'
                                        : 'text-on-surface'
                                    }`}
                                  >
                                    {l.title}
                                  </span>
                                  {rc > 0 && (
                                    <span className="font-mono text-mono-xs text-amber shrink-0 tabular-nums">
                                      {rc}
                                    </span>
                                  )}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Horizontal dashed connector to Center Spine */}
                      <div
                        className="hidden lg:block w-7 border-t border-dashed border-outline shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* CENTER SPINE: MAIN PHASE CARD */}
                  <div className="lg:col-span-4 min-w-0 flex flex-col items-center justify-center self-stretch order-1 lg:order-2">
                    <div
                      className={`hidden lg:block w-px flex-1 min-h-6 ${
                        idx > 0 ? 'bg-zinc-border' : 'bg-transparent'
                      }`}
                      aria-hidden="true"
                    />

                    <button
                      type="button"
                      onClick={() => onOpenPhase(phase.id)}
                      className={`w-full min-w-0 text-left rounded-md border p-lg flex flex-col gap-sm transition-colors duration-150 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${spineBorderClass}`}
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <div className="flex items-center gap-xs min-w-0">
                          <span className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface tabular-nums shrink-0">
                            PHASE {phase.number}
                          </span>
                          <span
                            className={`px-sm py-0.5 rounded-sm border font-mono text-mono-xs truncate ${getAiBadgeClasses(
                              phase.aiModeVariant
                            )}`}
                          >
                            {phase.aiMode}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-mono-xs tabular-nums shrink-0 ${
                            isDone
                              ? 'text-secondary'
                              : s.pct > 0
                              ? 'text-primary'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {s.pct}%
                        </span>
                      </div>

                      <h3 className="font-headline text-title-md text-on-surface">
                        {phase.shortTitle}
                      </h3>

                      <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            isDone ? 'bg-secondary' : 'bg-primary'
                          } transition-all duration-200`}
                          style={{ width: `${s.pct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between font-mono text-mono-xs text-on-surface-variant tabular-nums">
                        <span>{phase.duration}</span>
                        <span>
                          {s.done} / {s.total} items
                        </span>
                      </div>
                    </button>

                    <div
                      className={`hidden lg:block w-px flex-1 min-h-6 ${
                        !isLast ? 'bg-zinc-border' : 'bg-transparent'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* RIGHT BRANCH: BUILD SENTINEL & GATES */}
                  <div className="lg:col-span-4 min-w-0 flex items-center order-3 pl-md lg:pl-0 border-l lg:border-l-0 border-zinc-border ml-sm lg:ml-0 pb-md lg:pb-0">
                    <div className="w-full min-w-0 flex items-center">
                      <div
                        className="lg:hidden w-4 border-t border-dashed border-outline shrink-0 -ml-md mr-xs"
                        aria-hidden="true"
                      />
                      {/* Horizontal dashed connector from Center Spine */}
                      <div
                        className="hidden lg:block w-7 border-t border-dashed border-outline shrink-0"
                        aria-hidden="true"
                      />

                      <div className="flex-1 min-w-0 rounded-md bg-surface border border-zinc-border p-md flex flex-col gap-sm">
                        <div className="flex items-center justify-between gap-sm pb-xs border-b border-zinc-border">
                          <span className="font-mono text-mono-xs text-secondary uppercase tracking-wider truncate">
                            BUILD SENTINEL &amp; GATES
                          </span>
                          <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums shrink-0">
                            {rightDoneCount}/{rightTotalCount}
                          </span>
                        </div>

                        <div className="flex flex-col gap-xs min-w-0">
                          {phase.milestones.map((m) => {
                            const isTrimmed = Boolean(
                              m.cutStep && cutStepsEnabled[m.cutStep]
                            );
                            const rc = resCountFor(m.id);
                            return (
                              <div
                                key={m.id}
                                className={`w-full min-w-0 rounded border border-zinc-border bg-surface-container-low hover:bg-surface-container flex items-center gap-sm px-sm py-xs transition-colors duration-150 ${
                                  isTrimmed ? 'opacity-45' : ''
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    onCycleItemStatus('milestone', phase.id, m.id)
                                  }
                                  aria-label={`Cycle status for milestone: ${m.title}`}
                                  title="Click to cycle status: Not Started → In Progress → Completed"
                                  className="shrink-0 p-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
                                >
                                  <StatusNodeIcon status={m.status} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onInspectTarget({
                                      kind: 'milestone',
                                      phaseId: phase.id,
                                      itemId: m.id,
                                    })
                                  }
                                  className="min-w-0 flex-1 text-left flex items-center gap-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary rounded cursor-pointer"
                                >
                                  <span
                                    className={`px-1 py-0.5 rounded-sm border font-mono text-mono-xs shrink-0 ${getPriorityBadgeClasses(
                                      m.priority
                                    )}`}
                                  >
                                    {m.priority}
                                  </span>
                                  <span
                                    className={`font-body text-body-sm truncate min-w-0 flex-1 ${
                                      m.status === 'completed' || isTrimmed
                                        ? 'line-through text-on-surface-variant'
                                        : 'text-on-surface'
                                    }`}
                                  >
                                    {m.title}
                                  </span>
                                  {isTrimmed && (
                                    <span className="font-mono text-mono-xs text-amber shrink-0">
                                      CUT {m.cutStep}
                                    </span>
                                  )}
                                  {rc > 0 && !isTrimmed && (
                                    <span className="font-mono text-mono-xs text-primary shrink-0 tabular-nums">
                                      {rc}
                                    </span>
                                  )}
                                </button>
                              </div>
                            );
                          })}

                          {/* Pinned 2-Column Gate Row */}
                          <div className="grid grid-cols-2 gap-xs pt-xs min-w-0">
                            <div
                              className={`min-w-0 px-sm py-xs rounded border flex items-center gap-xs transition-colors duration-150 ${
                                secDone
                                  ? 'border-secondary-border bg-secondary-tint-soft text-secondary'
                                  : 'border-error-border bg-error-tint-soft text-error'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => onToggleGate('security', phase.id)}
                                aria-label={`Toggle SECURITY.md verification for Phase ${phase.number}`}
                                className="shrink-0 p-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error cursor-pointer"
                              >
                                <StatusNodeIcon
                                  status={secDone ? 'completed' : 'not_started'}
                                />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onInspectTarget({
                                    kind: 'security',
                                    phaseId: phase.id,
                                  })
                                }
                                className="font-mono text-mono-xs truncate text-left flex-1 cursor-pointer"
                              >
                                SECURITY.md
                              </button>
                            </div>

                            <div
                              className={`min-w-0 px-sm py-xs rounded border flex items-center gap-xs transition-colors duration-150 ${
                                noAiDone
                                  ? 'border-secondary-border bg-secondary-tint-soft text-secondary'
                                  : 'border-zinc-border bg-surface-container text-on-surface-variant'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => onToggleGate('noai', phase.id)}
                                aria-label={`Toggle No-AI check for Phase ${phase.number}`}
                                className="shrink-0 p-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
                              >
                                <StatusNodeIcon
                                  status={noAiDone ? 'completed' : 'not_started'}
                                />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onInspectTarget({
                                    kind: 'noai',
                                    phaseId: phase.id,
                                  })
                                }
                                className="font-mono text-mono-xs truncate text-left flex-1 cursor-pointer"
                              >
                                No-AI ≥80
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}
