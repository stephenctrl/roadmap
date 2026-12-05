import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Bot,
  Brain,
  CheckCircle2,
  CheckSquare,
  Circle,
  FileEdit,
  FlaskConical,
  Globe,
  Link as LinkIcon,
  Mic,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  getAiBadgeClasses,
  getDomain,
  getPhaseStats,
  getPriorityBadgeClasses,
  getTagBadgeClasses,
} from '../data/roadmapData';
import type {
  DrawerTarget,
  ItemStatus,
  PhaseData,
  PhaseFilter,
  TransferAssessmentRecord,
  WorkspaceView,
} from '../types/roadmap';
import { StatusNodeIcon } from './DiagramView';

interface PhasesViewProps {
  phase: PhaseData;
  hoursLogged: number;
  noAiPassed: boolean;
  securityVerified: boolean;
  transferRecord?: TransferAssessmentRecord;
  phaseFilter: PhaseFilter;
  cutStepsEnabled: Record<number, boolean>;
  openNotes: Record<string, boolean>;
  openLabs: Record<string, boolean>;
  onSwitchSubView: (view: WorkspaceView) => void;
  onChangeHours: (phaseId: string, hours: number) => void;
  onChangeFilter: (filter: PhaseFilter) => void;
  onCycleItemStatus: (
    kind: 'concept' | 'lab' | 'milestone',
    phaseId: string,
    itemId: string
  ) => void;
  onToggleLabOpen: (labId: string) => void;
  onUpdateLabField: (
    phaseId: string,
    labId: string,
    field: 'prediction' | 'result',
    value: string
  ) => void;
  onToggleNoteOpen: (milestoneId: string) => void;
  onUpdateMilestoneNote: (phaseId: string, milestoneId: string, note: string) => void;
  onToggleExplain: (phaseId: string, explainId: string) => void;
  onToggleEvidence: (phaseId: string, evidenceId: string) => void;
  onToggleGate: (kind: 'security' | 'noai', phaseId: string) => void;
  onInspectTarget: (target: DrawerTarget) => void;
  onOpenLabNotebook: (phaseId: string, labId: string) => void;
  onOpenTransferScorer: (phaseId: string) => void;
  onOpenSecurityThread: () => void;
}

const LOOP_FILTERS: { id: PhaseFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'incomplete', label: 'Incomplete' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
  { id: 'noai', label: 'No-AI Labs & Checks' },
];

export function PhasesView({
  phase,
  hoursLogged,
  noAiPassed,
  securityVerified,
  transferRecord,
  phaseFilter,
  cutStepsEnabled,
  openNotes,
  openLabs,
  onSwitchSubView,
  onChangeHours,
  onChangeFilter,
  onCycleItemStatus,
  onToggleLabOpen,
  onUpdateLabField,
  onToggleNoteOpen,
  onUpdateMilestoneNote,
  onToggleExplain,
  onToggleEvidence,
  onToggleGate,
  onInspectTarget,
  onOpenLabNotebook,
  onOpenTransferScorer,
  onOpenSecurityThread,
}: PhasesViewProps) {
  const stats = getPhaseStats(phase, cutStepsEnabled);

  function matchesStatusFilter(status: ItemStatus, isNoAiSection: boolean): boolean {
    if (phaseFilter === 'all') return true;
    if (phaseFilter === 'incomplete') return status !== 'completed';
    if (phaseFilter === 'in_progress') return status === 'in_progress';
    if (phaseFilter === 'completed') return status === 'completed';
    if (phaseFilter === 'noai') return isNoAiSection;
    return true;
  }

  function resCountFor(targetId: string): number {
    return phase.resources.filter((r) => r.targetId === targetId).length;
  }

  const filteredConcepts = phase.concepts.filter((c) =>
    matchesStatusFilter(c.status, false)
  );
  const filteredLabs = phase.labs.filter((l) => matchesStatusFilter(l.status, true));
  const filteredMilestones = phase.milestones.filter((m) =>
    matchesStatusFilter(m.status, false)
  );
  const filteredExplain = phase.explainPrompts.filter((x) =>
    matchesStatusFilter(x.explained ? 'completed' : 'not_started', true)
  );
  const filteredEvidence = phase.evidence.filter((e) =>
    matchesStatusFilter(e.done ? 'completed' : 'not_started', false)
  );

  const cDone = phase.concepts.filter((c) => c.status === 'completed').length;
  const lDone = phase.labs.filter((l) => l.status === 'completed').length;
  const activeMilestones = phase.milestones.filter(
    (m) => !(m.cutStep && cutStepsEnabled[m.cutStep])
  );
  const mDone = activeMilestones.filter((m) => m.status === 'completed').length;
  const xDone = phase.explainPrompts.filter((x) => x.explained).length;
  const eDone = phase.evidence.filter((e) => e.done).length;

  const transferTotal = transferRecord
    ? transferRecord.correctness +
      transferRecord.reasoning +
      transferRecord.debugging +
      transferRecord.communication
    : null;

  return (
    <div className="flex flex-col gap-xl max-w-[1440px] mx-auto">
      {/* Phase Header Card */}
      <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-lg">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-lg">
          <div className="flex flex-col gap-sm max-w-prose">
            <div className="flex flex-wrap items-center gap-sm">
              <span className="px-sm py-xs rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface-variant tabular-nums">
                PHASE {phase.number} • {phase.duration}
              </span>
              <span
                className={`inline-flex items-center px-sm py-xs rounded-sm border font-mono text-mono-xs ${getAiBadgeClasses(
                  phase.aiModeVariant
                )}`}
              >
                AI Mode: {phase.aiMode}
              </span>
              <div className="inline-flex items-center gap-xs p-0.5 rounded bg-zinc-ground border border-zinc-border">
                <button
                  type="button"
                  onClick={() => onSwitchSubView('graph')}
                  className="px-sm py-0.5 rounded-sm text-on-surface-variant hover:text-on-surface font-mono text-mono-xs cursor-pointer"
                >
                  Visual Graph
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchSubView('phases')}
                  className="px-sm py-0.5 rounded-sm bg-surface-container-high text-on-surface font-mono text-mono-xs cursor-pointer"
                >
                  Phase Detail
                </button>
              </div>
            </div>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              {phase.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {phase.outcome}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-md shrink-0">
            <div className="flex items-center gap-sm">
              <label
                htmlFor="phase-hours-input"
                className="font-mono text-mono-xs text-on-surface-variant"
              >
                Hours Logged:
              </label>
              <input
                id="phase-hours-input"
                type="number"
                min={0}
                max={400}
                value={hoursLogged}
                onChange={(e) =>
                  onChangeHours(phase.id, Math.max(0, Number(e.target.value) || 0))
                }
                className="w-20 px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-mono text-mono-xs text-on-surface tabular-nums text-right focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
              <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
                / ~{phase.targetHours}h
              </span>
            </div>

            <div className="w-full sm:w-60 flex flex-col gap-xs">
              <div className="flex items-center justify-between font-mono text-mono-xs tabular-nums">
                <span className="text-on-surface-variant">Phase Completion</span>
                <span className="text-secondary">
                  {stats.done} / {stats.total} ({stats.pct}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full rounded-full bg-secondary transition-all duration-200"
                  style={{ width: `${stats.pct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* AI Mode Rules Banner */}
        <div className="rounded bg-surface-container-low border border-zinc-border px-lg py-md flex items-start gap-md">
          <Bot className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface">
              AI Mode &amp; Gated Rules
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              {phase.aiModeRules}
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-md pt-xs border-t border-zinc-border">
          <div className="flex flex-wrap items-center gap-sm">
            <span className="font-mono text-mono-xs text-on-surface-variant uppercase mr-xs">
              Filter Loop:
            </span>
            {LOOP_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => onChangeFilter(f.id)}
                className={`px-md py-xs rounded font-label text-label-sm border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0 cursor-pointer ${
                  phaseFilter === f.id
                    ? 'bg-primary-container text-on-primary-container border-primary-border'
                    : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-mono-xs text-on-surface-variant">
            Click node circles to cycle status • Click text or docs to open Item Drawer
          </span>
        </div>
      </section>

      {/* Split 2-Column Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
        {/* Left/Center Column (7 cols on xl): Full 6-Part Learning Loop */}
        <div className="xl:col-span-7 flex flex-col gap-lg min-w-0">
          {/* 1. Concepts to Learn (CORE) */}
          {phaseFilter !== 'noai' && (
            <section className="rounded-md bg-surface border border-zinc-border overflow-hidden">
              <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center justify-between gap-md">
                <div className="flex items-center gap-sm">
                  <BookOpen className="w-[18px] h-[18px] text-primary" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-on-surface">
                    a) Concepts to Learn (CORE)
                  </h3>
                </div>
                <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
                  {cDone} / {phase.concepts.length} completed
                </span>
              </header>
              <div className="divide-y divide-zinc-border">
                {filteredConcepts.length === 0 ? (
                  <div className="p-lg font-body text-body-sm text-on-surface-variant">
                    No concepts match the current filter.
                  </div>
                ) : (
                  filteredConcepts.map((c) => {
                    const rc = resCountFor(c.id);
                    return (
                      <div
                        key={c.id}
                        className="px-xl py-md flex items-center justify-between gap-md hover:bg-surface-container-low transition-colors duration-150"
                      >
                        <div className="flex items-start gap-md flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() =>
                              onCycleItemStatus('concept', phase.id, c.id)
                            }
                            aria-label={`Cycle status for concept: ${c.title}`}
                            title="Cycle: Not Started → In Progress → Completed"
                            className="mt-0.5 shrink-0 p-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                          >
                            <StatusNodeIcon status={c.status} size="md" />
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
                            className="text-left flex-1 min-w-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
                          >
                            <span
                              className={`font-body text-body-md ${
                                c.status === 'completed'
                                  ? 'line-through text-on-surface-variant'
                                  : 'text-on-surface'
                              }`}
                            >
                              {c.title}
                            </span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onInspectTarget({
                              kind: 'concept',
                              phaseId: phase.id,
                              itemId: c.id,
                            })
                          }
                          className="shrink-0 px-sm py-xs rounded-sm border bg-surface-container border-zinc-border text-on-surface-variant hover:text-on-surface font-mono text-mono-xs whitespace-nowrap cursor-pointer"
                        >
                          {rc > 0 ? `${rc} docs` : '+ Link'}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          )}

          {/* 2. Concept Labs (No AI) */}
          <section className="rounded-md bg-surface border border-zinc-border overflow-hidden">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center justify-between gap-md">
              <div className="flex items-center gap-sm">
                <FlaskConical className="w-[18px] h-[18px] text-amber" aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-on-surface">
                  b) Concept Labs (No AI • 1–3 hrs)
                </h3>
              </div>
              <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
                {lDone} / {phase.labs.length} completed
              </span>
            </header>
            <div className="divide-y divide-zinc-border">
              {filteredLabs.length === 0 ? (
                <div className="p-lg font-body text-body-sm text-on-surface-variant">
                  No labs match the current filter.
                </div>
              ) : (
                filteredLabs.map((l, idx) => {
                  const isOpen = Boolean(openLabs[l.id]);
                  const hasNotes = Boolean(l.prediction || l.result || l.threeSentences);
                  const rc = resCountFor(l.id);
                  return (
                    <div
                      key={l.id}
                      className="px-xl py-md flex flex-col gap-sm hover:bg-surface-container-low transition-colors duration-150"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-md">
                        <div className="flex items-start gap-md flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() => onCycleItemStatus('lab', phase.id, l.id)}
                            aria-label={`Cycle status for Lab ${idx + 1}: ${l.title}`}
                            title="Cycle: Not Started → In Progress → Completed"
                            className="mt-0.5 shrink-0 p-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber cursor-pointer"
                          >
                            <StatusNodeIcon status={l.status} size="md" />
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
                            className="text-left flex-1 min-w-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber rounded"
                          >
                            <span className="font-mono text-mono-xs text-amber mr-sm">
                              LAB {idx + 1}
                            </span>
                            <span
                              className={`font-body text-body-md ${
                                l.status === 'completed'
                                  ? 'line-through text-on-surface-variant'
                                  : 'text-on-surface'
                              }`}
                            >
                              {l.title}
                            </span>
                          </button>
                        </div>

                        <div className="flex items-center gap-xs shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              onInspectTarget({
                                kind: 'lab',
                                phaseId: phase.id,
                                itemId: l.id,
                              })
                            }
                            className="px-sm py-xs rounded font-mono text-mono-xs border bg-surface-container border-zinc-border text-on-surface-variant hover:text-on-surface cursor-pointer"
                          >
                            {rc > 0 ? `${rc} docs` : '+ Link'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleLabOpen(l.id)}
                            className={`px-sm py-xs rounded font-mono text-mono-xs border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                              hasNotes
                                ? 'bg-amber-tint text-amber border-amber-border'
                                : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface'
                            }`}
                          >
                            {isOpen ? 'Hide Quick Log' : 'Quick Log'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenLabNotebook(phase.id, l.id)}
                            className="inline-flex items-center gap-xs px-sm py-xs rounded font-mono text-mono-xs border bg-amber-tint-soft text-amber border-amber-border hover:bg-amber-tint cursor-pointer"
                          >
                            <span>Notebook</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="pl-8 grid grid-cols-1 sm:grid-cols-2 gap-sm pt-xs">
                          <input
                            type="text"
                            value={l.prediction}
                            onChange={(e) =>
                              onUpdateLabField(
                                phase.id,
                                l.id,
                                'prediction',
                                e.target.value
                              )
                            }
                            placeholder="Prediction before running..."
                            className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-amber"
                          />
                          <input
                            type="text"
                            value={l.result}
                            onChange={(e) =>
                              onUpdateLabField(phase.id, l.id, 'result', e.target.value)
                            }
                            placeholder="Observed result & surprise..."
                            className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-amber"
                          />
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* 3. Build Sentinel (Milestones) */}
          {phaseFilter !== 'noai' && (
            <section className="rounded-md bg-surface border border-zinc-border overflow-hidden">
              <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center justify-between gap-md">
                <div className="flex items-center gap-sm">
                  <CheckSquare
                    className="w-[18px] h-[18px] text-secondary"
                    aria-hidden="true"
                  />
                  <h3 className="font-headline text-headline-md text-on-surface">
                    c) Build Sentinel (Milestones)
                  </h3>
                </div>
                <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
                  {mDone} / {activeMilestones.length} done
                </span>
              </header>
              <div className="divide-y divide-zinc-border">
                {filteredMilestones.length === 0 ? (
                  <div className="p-lg font-body text-body-sm text-on-surface-variant">
                    No milestones match the current filter.
                  </div>
                ) : (
                  filteredMilestones.map((m, idx) => {
                    const isTrimmed = Boolean(m.cutStep && cutStepsEnabled[m.cutStep]);
                    const noteOpen = Boolean(openNotes[m.id]);
                    const hasNote = Boolean(m.note && m.note.trim());
                    const rc = resCountFor(m.id);
                    return (
                      <div
                        key={m.id}
                        className={`px-xl py-md flex flex-col gap-sm hover:bg-surface-container-low transition-colors duration-150 ${
                          isTrimmed ? 'opacity-50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-md">
                          <button
                            type="button"
                            onClick={() =>
                              onCycleItemStatus('milestone', phase.id, m.id)
                            }
                            aria-label={`Cycle status for milestone: ${m.title}`}
                            title="Cycle: Not Started → In Progress → Completed"
                            className="mt-0.5 shrink-0 p-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
                          >
                            <StatusNodeIcon status={m.status} size="md" />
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
                            className="flex-1 min-w-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary rounded"
                          >
                            <div className="flex flex-wrap items-center gap-sm">
                              <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
                                0{idx + 1}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded-sm border font-mono text-mono-xs uppercase tracking-wider ${getPriorityBadgeClasses(
                                  m.priority
                                )}`}
                              >
                                {m.priority}
                              </span>
                              {isTrimmed && (
                                <span className="px-1.5 py-0.5 rounded-sm bg-amber-tint border border-amber-border font-mono text-mono-xs text-amber">
                                  CUT #{m.cutStep}
                                </span>
                              )}
                              <span
                                className={`font-body text-body-md ${
                                  m.status === 'completed' || isTrimmed
                                    ? 'line-through text-on-surface-variant'
                                    : 'text-on-surface'
                                }`}
                              >
                                {m.title}
                              </span>
                            </div>
                          </button>

                          <div className="flex items-center gap-xs shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onInspectTarget({
                                  kind: 'milestone',
                                  phaseId: phase.id,
                                  itemId: m.id,
                                })
                              }
                              className="px-sm py-xs rounded font-mono text-mono-xs border bg-surface-container border-zinc-border text-on-surface-variant hover:text-on-surface whitespace-nowrap cursor-pointer"
                            >
                              {rc > 0 ? `${rc} docs` : '+ Link'}
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleNoteOpen(m.id)}
                              className={`inline-flex items-center gap-xs px-sm py-xs rounded font-mono text-mono-xs border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                                hasNote
                                  ? 'bg-primary-tint-subtle text-primary border-primary-border'
                                  : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface'
                              }`}
                            >
                              <FileEdit className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{hasNote ? 'Note' : '+ Note'}</span>
                            </button>
                          </div>
                        </div>

                        {noteOpen && (
                          <div className="pl-8">
                            <textarea
                              rows={2}
                              value={m.note}
                              onChange={(e) =>
                                onUpdateMilestoneNote(phase.id, m.id, e.target.value)
                              }
                              placeholder="Add implementation notes, commands, PR links, or blockers..."
                              className="w-full p-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          )}

          {/* 4. Explain-It Checkpoint (Aloud, No Notes) */}
          <section className="rounded-md bg-surface border border-zinc-border overflow-hidden">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center justify-between gap-md">
              <div className="flex items-center gap-sm">
                <Mic className="w-[18px] h-[18px] text-primary" aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-on-surface">
                  d) Explain-It Checkpoint (Aloud, No Notes)
                </h3>
              </div>
              <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
                {xDone} / {phase.explainPrompts.length} recalled
              </span>
            </header>
            <div className="divide-y divide-zinc-border">
              {filteredExplain.length === 0 ? (
                <div className="p-lg font-body text-body-sm text-on-surface-variant">
                  No explain-it prompts match the current filter.
                </div>
              ) : (
                filteredExplain.map((x) => (
                  <div
                    key={x.id}
                    className="px-xl py-md flex flex-wrap items-center justify-between gap-md hover:bg-surface-container-low transition-colors duration-150"
                  >
                    <span
                      className={`font-body text-body-md flex-1 min-w-0 ${
                        x.explained ? 'text-on-surface-variant' : 'text-on-surface'
                      }`}
                    >
                      {x.prompt}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleExplain(phase.id, x.id)}
                      className={`shrink-0 px-sm py-xs rounded font-mono text-mono-xs border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        x.explained
                          ? 'bg-secondary-tint text-secondary border-secondary-border'
                          : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface'
                      }`}
                    >
                      {x.explained ? 'Explained From Memory ✓' : 'Mark Explained'}
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* 5. Finish Line (Evidence Required) */}
          {phaseFilter !== 'noai' && (
            <section className="rounded-md bg-surface border border-zinc-border overflow-hidden">
              <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center justify-between gap-md">
                <div className="flex items-center gap-sm">
                  <BadgeCheck
                    className="w-[18px] h-[18px] text-secondary"
                    aria-hidden="true"
                  />
                  <h3 className="font-headline text-headline-md text-on-surface">
                    e) Finish Line (Evidence Required)
                  </h3>
                </div>
                <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
                  {eDone} / {phase.evidence.length} verified
                </span>
              </header>
              <div className="divide-y divide-zinc-border">
                {filteredEvidence.length === 0 ? (
                  <div className="p-lg font-body text-body-sm text-on-surface-variant">
                    No evidence items match the current filter.
                  </div>
                ) : (
                  filteredEvidence.map((ev) => (
                    <label
                      key={ev.id}
                      className="px-xl py-md flex items-center gap-md cursor-pointer hover:bg-surface-container-low transition-colors duration-150"
                    >
                      <input
                        type="checkbox"
                        checked={ev.done}
                        onChange={() => onToggleEvidence(phase.id, ev.id)}
                        className="w-4 h-4 shrink-0 rounded-sm bg-zinc-ground border-zinc-border accent-emerald-500 cursor-pointer"
                      />
                      <span
                        className={`font-body text-body-md ${
                          ev.done
                            ? 'line-through text-on-surface-variant'
                            : 'text-on-surface'
                        }`}
                      >
                        {ev.title}
                      </span>
                    </label>
                  ))
                )}
              </div>
            </section>
          )}

          {/* 6. No-AI Transfer Check (7-14 Days Later) */}
          <section className="rounded-md bg-surface-container border border-zinc-border p-xl flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-md">
              <div className="flex items-center gap-sm">
                <Brain
                  className={`w-5 h-5 ${noAiPassed ? 'text-secondary' : 'text-amber'}`}
                  aria-hidden="true"
                />
                <h3 className="font-headline text-headline-md text-on-surface">
                  f) No-AI Transfer Check (7–14 Days Later)
                </h3>
              </div>
              <div className="flex items-center gap-xs">
                {transferTotal !== null && (
                  <span className="px-sm py-xs rounded-sm bg-surface-container-high border border-zinc-border font-mono text-mono-xs text-on-surface tabular-nums">
                    Score: {transferTotal}/100
                  </span>
                )}
                <span
                  className={`px-sm py-xs rounded-sm border font-mono text-mono-xs ${
                    noAiPassed
                      ? 'bg-secondary-tint text-secondary border-secondary-border'
                      : 'bg-amber-tint text-amber border-amber-border'
                  }`}
                >
                  {noAiPassed ? 'PASSED (≥80/100)' : 'PENDING VERIFICATION'}
                </span>
              </div>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {phase.noAiCheck}
            </p>
            <footer className="pt-md border-t border-zinc-border flex flex-wrap items-center justify-between gap-md">
              <span className="font-mono text-mono-xs text-on-surface-variant">
                Rubric: 40 Correctness • 25 Reasoning • 20 Debugging • 15 Communication
              </span>
              <div className="flex flex-wrap items-center gap-sm">
                <button
                  type="button"
                  onClick={() => onOpenTransferScorer(phase.id)}
                  className="inline-flex items-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 cursor-pointer"
                >
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Open Transfer Scorer</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleGate('noai', phase.id)}
                  className={`inline-flex items-center gap-sm px-md py-sm rounded font-label text-label-sm border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap cursor-pointer ${
                    noAiPassed
                      ? 'bg-secondary-container text-on-secondary-container border-secondary-border'
                      : 'bg-surface-container-high text-on-surface border-zinc-border hover:bg-surface-container-highest'
                  }`}
                >
                  {noAiPassed ? (
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Circle className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{noAiPassed ? 'Gate Passed ✓' : 'Quick Mark Passed'}</span>
                </button>
              </div>
            </footer>
          </section>
        </div>

        {/* Right Column (5 cols on xl): Phase Security & Linked Resources Overview */}
        <aside
          aria-label="Phase Security and Linked Resources"
          className="xl:col-span-5 flex flex-col gap-lg min-w-0"
        >
          {/* Phase Security & SECURITY.md Card */}
          <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <div className="flex items-center gap-sm min-w-0">
                <ShieldCheck className="w-[18px] h-[18px] text-error shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-title-md text-on-surface">
                  Phase Security &amp; SECURITY.md
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenSecurityThread}
                className="px-sm py-xs rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-primary hover:bg-surface-container-high cursor-pointer shrink-0"
              >
                Open Security Thread →
              </button>
            </div>
            <div className="flex flex-col gap-xs">
              <h3 className="font-title text-title-md text-on-surface">
                {phase.securityDeliverable.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {phase.securityDeliverable.practice}
              </p>
            </div>
            <div className="rounded bg-zinc-ground border border-zinc-border px-md py-sm flex items-center justify-between gap-md">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  Required Evidence
                </span>
                <span className="font-body text-body-sm text-on-surface">
                  {phase.securityDeliverable.evidence}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onToggleGate('security', phase.id)}
                className={`shrink-0 px-sm py-xs rounded font-mono text-mono-xs border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  securityVerified
                    ? 'bg-secondary-tint text-secondary border-secondary-border'
                    : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface'
                }`}
              >
                {securityVerified ? 'Verified ✓' : 'Mark Verified'}
              </button>
            </div>
          </section>

          {/* Phase Linked Resources Overview Card */}
          <section className="rounded-md bg-surface border border-zinc-border overflow-hidden flex flex-col">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex flex-wrap items-center justify-between gap-sm">
              <div className="flex items-center gap-sm min-w-0">
                <LinkIcon className="w-[18px] h-[18px] text-primary shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-title-md text-on-surface">
                  Official &amp; Linked Resources
                </h2>
              </div>
              <div className="flex items-center gap-xs">
                <span className="px-sm py-xs rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface-variant tabular-nums">
                  {phase.resources.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onInspectTarget({
                      kind: 'phase-resources',
                      phaseId: phase.id,
                    })
                  }
                  className="inline-flex items-center gap-xs px-sm py-xs rounded bg-primary-container text-on-primary-container border border-primary-border font-mono text-mono-xs hover:opacity-90 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Manage / Link</span>
                </button>
              </div>
            </header>

            <div className="divide-y divide-zinc-border">
              {phase.resources.length === 0 ? (
                <div className="p-xl text-center font-body text-body-sm text-on-surface-variant">
                  No resources linked to Phase {phase.number} yet.
                </div>
              ) : (
                phase.resources.map((res) => (
                  <div
                    key={res.id}
                    className="px-xl py-md flex items-start justify-between gap-md hover:bg-surface-container-low transition-colors duration-150"
                  >
                    <div className="flex items-start gap-md min-w-0">
                      <span className="mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded bg-surface-container border border-zinc-border text-primary shrink-0">
                        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-xs min-w-0">
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-label text-label-lg text-on-surface hover:text-primary truncate"
                        >
                          {res.title}
                        </a>
                        <div className="flex flex-wrap items-center gap-xs">
                          <span className="font-mono text-mono-xs text-on-surface-variant truncate">
                            {getDomain(res.url)}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded-sm border font-mono text-mono-xs ${getTagBadgeClasses(
                              res.tag
                            )}`}
                          >
                            {res.tag}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
