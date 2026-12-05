import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  FlaskConical,
  Globe,
  Link2,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import {
  getDomain,
  getPriorityBadgeClasses,
  getTagBadgeClasses,
} from '../data/roadmapData';
import type {
  DrawerTarget,
  ItemStatus,
  PhaseData,
  ResourceTag,
} from '../types/roadmap';

interface ItemDrawerProps {
  target: DrawerTarget | null;
  phases: PhaseData[];
  securityVerified: Record<string, boolean>;
  noAiPassed: Record<string, boolean>;
  onClose: () => void;
  onSetItemStatus: (
    kind: 'concept' | 'lab' | 'milestone',
    phaseId: string,
    itemId: string,
    status: ItemStatus
  ) => void;
  onUpdateMilestoneNote: (phaseId: string, milestoneId: string, note: string) => void;
  onToggleGate: (kind: 'security' | 'noai', phaseId: string) => void;
  onSaveResource: (
    phaseId: string,
    resource: {
      id?: string;
      title: string;
      url: string;
      targetId: string;
      tag: ResourceTag;
    }
  ) => void;
  onDeleteResource: (phaseId: string, resourceId: string) => void;
  onOpenLabNotebook: (phaseId: string, labId: string) => void;
  onOpenTransferScorer: (phaseId: string) => void;
  onOpenSecurityThread: () => void;
}

const RESOURCE_TAGS: ResourceTag[] = [
  'Docs',
  'Book',
  'Video',
  'Repo',
  'Lab',
  'Security',
];

const STATUS_OPTIONS: { value: ItemStatus; label: string }[] = [
  { value: 'not_started', label: 'Not Started' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

export function ItemDrawer({
  target,
  phases,
  securityVerified,
  noAiPassed,
  onClose,
  onSetItemStatus,
  onUpdateMilestoneNote,
  onToggleGate,
  onSaveResource,
  onDeleteResource,
  onOpenLabNotebook,
  onOpenTransferScorer,
  onOpenSecurityThread,
}: ItemDrawerProps) {
  const titleInputRef = useRef<HTMLInputElement>(null);
  const [editId, setEditId] = useState('');
  const [resTitle, setResTitle] = useState('');
  const [resUrl, setResUrl] = useState('');
  const [resTag, setResTag] = useState<ResourceTag>('Docs');
  const [resTargetId, setResTargetId] = useState('');

  const phase = target
    ? phases.find((p) => p.id === target.phaseId) ?? null
    : null;

  const nodeTargetId =
    target &&
    (target.kind === 'concept' ||
      target.kind === 'lab' ||
      target.kind === 'milestone')
      ? target.itemId
      : target?.kind === 'security'
      ? `${target.phaseId}-security`
      : target?.kind === 'noai'
      ? `${target.phaseId}-noai`
      : '';

  useEffect(() => {
    setEditId('');
    setResTitle('');
    setResUrl('');
    setResTag('Docs');
    setResTargetId(nodeTargetId);
  }, [target, nodeTargetId]);

  if (!target || !phase) return null;

  const concept =
    target.kind === 'concept'
      ? phase.concepts.find((c) => c.id === target.itemId)
      : undefined;
  const lab =
    target.kind === 'lab'
      ? phase.labs.find((l) => l.id === target.itemId)
      : undefined;
  const labIndex =
    target.kind === 'lab'
      ? phase.labs.findIndex((l) => l.id === target.itemId) + 1
      : 0;
  const milestone =
    target.kind === 'milestone'
      ? phase.milestones.find((m) => m.id === target.itemId)
      : undefined;

  const isPhaseWide = target.kind === 'phase-resources';
  const matchingResources = isPhaseWide
    ? phase.resources
    : phase.resources.filter((r) => r.targetId === nodeTargetId);

  const allNodeOptions = [
    { id: '', label: `Whole Phase ${phase.number}` },
    ...phase.concepts.map((c, i) => ({
      id: c.id,
      label: `Concept ${i + 1}: ${c.title.slice(0, 32)}…`,
    })),
    ...phase.labs.map((l, i) => ({
      id: l.id,
      label: `Lab ${i + 1}: ${l.title.slice(0, 32)}…`,
    })),
    ...phase.milestones.map((m, i) => ({
      id: m.id,
      label: `Milestone ${i + 1}: ${m.title.slice(0, 32)}…`,
    })),
    { id: `${phase.id}-security`, label: 'SECURITY.md Gate' },
    { id: `${phase.id}-noai`, label: 'No-AI ≥80 Transfer Gate' },
  ];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!phase) return;
    const t = resTitle.trim();
    const u = resUrl.trim();
    if (!t || !u) return;
    onSaveResource(phase.id, {
      id: editId || undefined,
      title: t,
      url: u,
      targetId: isPhaseWide ? resTargetId : nodeTargetId,
      tag: resTag,
    });
    setEditId('');
    setResTitle('');
    setResUrl('');
    setResTag('Docs');
  }

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-zinc-ground-overlay"
        aria-hidden="true"
      />
      <aside
        aria-label="Item details and linked resources"
        className="fixed inset-y-0 right-0 z-50 w-full max-w-[32rem] bg-surface border-l border-zinc-border flex flex-col overflow-hidden"
      >
        <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center justify-between gap-md">
          <div className="flex items-center gap-sm min-w-0">
            <span className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface tabular-nums shrink-0">
              PHASE {phase.number}
            </span>
            <span className="font-mono text-mono-xs text-primary uppercase truncate">
              {target.kind === 'concept' && 'CORE Concept'}
              {target.kind === 'lab' && `No-AI Concept Lab ${labIndex}`}
              {target.kind === 'milestone' && 'Build Sentinel Milestone'}
              {target.kind === 'security' && 'SECURITY.md Evidence Gate'}
              {target.kind === 'noai' && 'No-AI Transfer Gate'}
              {target.kind === 'phase-resources' && 'Phase Resources'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-xl flex flex-col gap-xl">
          {/* Node Details Section */}
          {concept && (
            <section className="flex flex-col gap-md">
              <p className="font-body text-body-md text-on-surface leading-relaxed">
                {concept.title}
              </p>
              <div className="flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  Status
                </span>
                <div className="grid grid-cols-3 gap-xs">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        onSetItemStatus('concept', phase.id, concept.id, opt.value)
                      }
                      className={`px-sm py-xs rounded border font-mono text-mono-xs transition-colors cursor-pointer ${
                        concept.status === opt.value
                          ? 'bg-primary-container text-on-primary-container border-primary-border'
                          : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {lab && (
            <section className="flex flex-col gap-md">
              <div className="rounded border border-amber-border bg-amber-tint-soft p-md flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-amber uppercase">
                  No-AI Concept Lab {labIndex} (1–3 hrs)
                </span>
                <p className="font-body text-body-md text-on-surface leading-relaxed">
                  {lab.title}
                </p>
              </div>

              <div className="flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  Status
                </span>
                <div className="grid grid-cols-3 gap-xs">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        onSetItemStatus('lab', phase.id, lab.id, opt.value)
                      }
                      className={`px-sm py-xs rounded border font-mono text-mono-xs transition-colors cursor-pointer ${
                        lab.status === opt.value
                          ? 'bg-primary-container text-on-primary-container border-primary-border'
                          : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {(lab.prediction || lab.result) && (
                <div className="rounded bg-zinc-ground border border-zinc-border p-md flex flex-col gap-xs">
                  {lab.prediction && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      <strong className="text-on-surface">Prediction:</strong>{' '}
                      {lab.prediction}
                    </p>
                  )}
                  {lab.result && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      <strong className="text-on-surface">Result:</strong>{' '}
                      {lab.result}
                    </p>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  onOpenLabNotebook(phase.id, lab.id);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-sm px-md py-sm rounded bg-amber-tint text-amber border border-amber-border font-label text-label-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                <FlaskConical className="w-4 h-4" aria-hidden="true" />
                <span>Open Concept Lab Notebook</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </section>
          )}

          {milestone && (
            <section className="flex flex-col gap-md">
              <div className="flex items-center gap-sm">
                <span
                  className={`px-sm py-0.5 rounded-sm border font-mono text-mono-xs uppercase ${getPriorityBadgeClasses(
                    milestone.priority
                  )}`}
                >
                  {milestone.priority}
                </span>
                {milestone.cutStep && (
                  <span className="px-sm py-0.5 rounded-sm bg-amber-tint border border-amber-border font-mono text-mono-xs text-amber">
                    Section 9 Cut Order #{milestone.cutStep}
                  </span>
                )}
              </div>

              <p className="font-body text-body-md text-on-surface leading-relaxed">
                {milestone.title}
              </p>

              <div className="flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  Status
                </span>
                <div className="grid grid-cols-3 gap-xs">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        onSetItemStatus(
                          'milestone',
                          phase.id,
                          milestone.id,
                          opt.value
                        )
                      }
                      className={`px-sm py-xs rounded border font-mono text-mono-xs transition-colors cursor-pointer ${
                        milestone.status === opt.value
                          ? 'bg-primary-container text-on-primary-container border-primary-border'
                          : 'bg-surface-container text-on-surface-variant border-zinc-border hover:text-on-surface'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="drawer-milestone-note"
                  className="font-mono text-mono-xs text-on-surface-variant uppercase"
                >
                  Implementation Notes &amp; Blockers
                </label>
                <textarea
                  id="drawer-milestone-note"
                  rows={3}
                  value={milestone.note}
                  onChange={(e) =>
                    onUpdateMilestoneNote(phase.id, milestone.id, e.target.value)
                  }
                  placeholder="Record commands, PR links, benchmarks, or blockers..."
                  className="w-full p-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </section>
          )}

          {target.kind === 'security' && (
            <section className="flex flex-col gap-md">
              <div className="rounded border border-error-border bg-error-tint-soft p-md flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-error uppercase">
                  {phase.securityDeliverable.title}
                </span>
                <p className="font-body text-body-sm text-on-surface">
                  {phase.securityDeliverable.practice}
                </p>
              </div>
              <div className="rounded bg-zinc-ground border border-zinc-border p-md flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  Required SECURITY.md Evidence
                </span>
                <p className="font-body text-body-md text-on-surface">
                  {phase.securityDeliverable.evidence}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-sm">
                <button
                  type="button"
                  onClick={() => onToggleGate('security', phase.id)}
                  className={`flex-1 px-md py-sm rounded border font-label text-label-sm transition-colors cursor-pointer ${
                    securityVerified[phase.id]
                      ? 'bg-secondary-container text-on-secondary-container border-secondary-border'
                      : 'bg-surface-container text-on-surface border-zinc-border hover:bg-surface-container-high'
                  }`}
                >
                  {securityVerified[phase.id]
                    ? 'SECURITY.md Verified ✓'
                    : 'Mark SECURITY.md Verified'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenSecurityThread();
                    onClose();
                  }}
                  className="inline-flex items-center gap-xs px-md py-sm rounded bg-surface-container border border-zinc-border font-label text-label-sm text-on-surface hover:bg-surface-container-high cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-error" aria-hidden="true" />
                  <span>Security Thread</span>
                </button>
              </div>
            </section>
          )}

          {target.kind === 'noai' && (
            <section className="flex flex-col gap-md">
              <div className="rounded bg-zinc-ground border border-zinc-border p-md flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  7–14 Day Independent Transfer Task
                </span>
                <p className="font-body text-body-md text-on-surface">
                  {phase.noAiCheck}
                </p>
              </div>
              <p className="font-mono text-mono-xs text-on-surface-variant">
                Rubric (Pass ≥80/100): Correctness 40 • Reasoning 25 • Debugging 20 • Communication 15
              </p>
              <div className="flex flex-wrap items-center gap-sm">
                <button
                  type="button"
                  onClick={() => onToggleGate('noai', phase.id)}
                  className={`flex-1 px-md py-sm rounded border font-label text-label-sm transition-colors cursor-pointer ${
                    noAiPassed[phase.id]
                      ? 'bg-secondary-container text-on-secondary-container border-secondary-border'
                      : 'bg-surface-container text-on-surface border-zinc-border hover:bg-surface-container-high'
                  }`}
                >
                  {noAiPassed[phase.id]
                    ? 'No-AI Check Passed ✓'
                    : 'Mark No-AI Check Passed'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenTransferScorer(phase.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container border border-primary-border font-label text-label-sm hover:opacity-90 cursor-pointer"
                >
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Open Independent Transfer Scorer</span>
                </button>
              </div>
            </section>
          )}

          {isPhaseWide && (
            <section className="flex flex-col gap-xs">
              <h3 className="font-headline text-title-md text-on-surface">
                {phase.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Showing all {phase.resources.length} official &amp; custom resources linked to Phase {phase.number}.
              </p>
            </section>
          )}

          {/* Linked Resources Section */}
          <section className="border-t border-zinc-border pt-lg flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <h3 className="font-headline text-title-md text-on-surface flex items-center gap-xs">
                <Link2 className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>
                  {isPhaseWide
                    ? 'All Phase Linked Resources'
                    : 'Linked Resources for This Node'}
                </span>
              </h3>
              <span className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface-variant tabular-nums">
                {matchingResources.length}
              </span>
            </div>

            <div className="rounded-md border border-zinc-border divide-y divide-zinc-border bg-surface-container-low">
              {matchingResources.length === 0 ? (
                <div className="p-md font-body text-body-sm text-on-surface-variant text-center">
                  No resources linked to this node yet. Add one below.
                </div>
              ) : (
                matchingResources.map((res) => (
                  <div
                    key={res.id}
                    className="p-md flex items-start justify-between gap-sm hover:bg-surface-container transition-colors"
                  >
                    <div className="flex items-start gap-sm min-w-0">
                      <Globe
                        className="w-4 h-4 text-primary mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1 min-w-0">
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

                    <div className="flex items-center gap-xs shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditId(res.id);
                          setResTitle(res.title);
                          setResUrl(res.url);
                          setResTag((res.tag as ResourceTag) || 'Docs');
                          setResTargetId(res.targetId);
                          titleInputRef.current?.focus();
                        }}
                        aria-label="Edit resource"
                        className="w-7 h-7 inline-flex items-center justify-center rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteResource(phase.id, res.id)}
                        aria-label="Delete resource"
                        className="w-7 h-7 inline-flex items-center justify-center rounded text-on-surface-variant hover:text-error hover:bg-error-tint cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* + Link Resource to This Node Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-md bg-surface-container-low border border-zinc-border p-md flex flex-col gap-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-on-surface">
                  {editId ? 'Edit Linked Resource' : '+ Link Resource to This Node'}
                </span>
                {editId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditId('');
                      setResTitle('');
                      setResUrl('');
                    }}
                    className="font-mono text-mono-xs text-amber hover:underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <input
                ref={titleInputRef}
                type="text"
                required
                value={resTitle}
                onChange={(e) => setResTitle(e.target.value)}
                placeholder="Resource title (e.g., PostgreSQL Window Functions)"
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border text-on-surface font-body text-body-sm placeholder:text-on-surface-variant focus:outline-none focus:border-primary"
              />

              <input
                type="url"
                required
                value={resUrl}
                onChange={(e) => setResUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border text-on-surface font-mono text-mono-xs placeholder:text-on-surface-variant focus:outline-none focus:border-primary"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <select
                  value={resTag}
                  onChange={(e) => setResTag(e.target.value as ResourceTag)}
                  aria-label="Resource category tag"
                  className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border text-on-surface font-body text-body-sm focus:outline-none focus:border-primary"
                >
                  {RESOURCE_TAGS.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>

                {isPhaseWide ? (
                  <select
                    value={resTargetId}
                    onChange={(e) => setResTargetId(e.target.value)}
                    aria-label="Target node"
                    className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border text-on-surface font-body text-body-sm focus:outline-none focus:border-primary"
                  >
                    {allNodeOptions.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{editId ? 'Save Changes' : 'Link Resource'}</span>
                  </button>
                )}
              </div>

              {isPhaseWide && (
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{editId ? 'Save Changes' : 'Link Resource'}</span>
                </button>
              )}
            </form>
          </section>
        </div>
      </aside>
    </>
  );
}
