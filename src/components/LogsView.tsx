import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookMarked,
  Bot,
  CalendarCheck2,
  Check,
  CheckSquare,
  Copy,
  FileCode2,
  FlaskConical,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  AI_MODES_TABLE,
  DEFINITION_OF_DONE,
  DELEGATED_MODE_RULES,
  LEARNING_LOOP_STEPS,
  NEXT_7_DAYS_ITEMS,
  PDF_OUTLINES,
  PDF_REMINDER,
  STUDY_HABITS,
  cycleStatus,
} from '../data/roadmapData';
import type {
  AiLogEntry,
  ItemStatus,
  LabItem,
  LogsSubTab,
  PhaseData,
  ReviewGauntletEntry,
  StudyLogEntry,
  TransferAssessmentRecord,
} from '../types/roadmap';
import { StatusNodeIcon } from './DiagramView';

interface LogsViewProps {
  phases: PhaseData[];
  subTab: LogsSubTab;
  selectedLabKey: { phaseId: string; labId: string } | null;
  selectedScorerPhaseId: string;
  studyLogs: StudyLogEntry[];
  aiLogs: AiLogEntry[];
  gauntlets: ReviewGauntletEntry[];
  transferScores: Record<string, TransferAssessmentRecord>;
  noAiPassed: Record<string, boolean>;
  next7DaysDone: Record<string, boolean>;
  definitionOfDone: Record<string, boolean>;
  onChangeSubTab: (tab: LogsSubTab) => void;
  onSelectLabKey: (key: { phaseId: string; labId: string }) => void;
  onSelectScorerPhase: (phaseId: string) => void;
  onAddStudyLog: (entry: Omit<StudyLogEntry, 'id' | 'createdAt'>) => void;
  onDeleteStudyLog: (id: string) => void;
  onUpdateLabDetails: (
    phaseId: string,
    labId: string,
    patch: Partial<LabItem>
  ) => void;
  onAddAiLog: (entry: Omit<AiLogEntry, 'id'>) => void;
  onDeleteAiLog: (id: string) => void;
  onAddGauntlet: (entry: Omit<ReviewGauntletEntry, 'id'>) => void;
  onDeleteGauntlet: (id: string) => void;
  onSaveTransferScore: (record: TransferAssessmentRecord) => void;
  onToggleNext7Days: (id: string) => void;
  onToggleDefinitionOfDone: (id: string) => void;
}

const SUB_TABS: { id: LogsSubTab; label: string }[] = [
  { id: 'study', label: 'STUDY_LOG.md & Next 7 Days' },
  { id: 'labs', label: 'Concept Lab Notebook' },
  { id: 'ailog', label: 'AI_LOG.md, Modes & Gauntlet' },
  { id: 'scorer', label: 'Transfer Scorer & DoD' },
];

export function LogsView({
  phases,
  subTab,
  selectedLabKey,
  selectedScorerPhaseId,
  studyLogs,
  aiLogs,
  gauntlets,
  transferScores,
  noAiPassed,
  next7DaysDone,
  definitionOfDone,
  onChangeSubTab,
  onSelectLabKey,
  onSelectScorerPhase,
  onAddStudyLog,
  onDeleteStudyLog,
  onUpdateLabDetails,
  onAddAiLog,
  onDeleteAiLog,
  onAddGauntlet,
  onDeleteGauntlet,
  onSaveTransferScore,
  onToggleNext7Days,
  onToggleDefinitionOfDone,
}: LogsViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // STUDY_LOG.md form state
  const [weekAndHours, setWeekAndHours] = useState('');
  const [featureShipped, setFeatureShipped] = useState('');
  const [conceptInOwnWords, setConceptInOwnWords] = useState('');
  const [whatFailedAndInvestigation, setWhatFailedAndInvestigation] = useState('');
  const [wrongPredictions, setWrongPredictions] = useState('');
  const [aiModeAndVerified, setAiModeAndVerified] = useState('');
  const [securityObservation, setSecurityObservation] = useState('');
  const [unansweredAndNextGoal, setUnansweredAndNextGoal] = useState('');
  const [independentRetry, setIndependentRetry] = useState('');

  // AI_LOG.md form state
  const [aiDate, setAiDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [aiTask, setAiTask] = useState('');
  const [aiWrong, setAiWrong] = useState('');
  const [aiCaught, setAiCaught] = useState('');
  const [aiChanged, setAiChanged] = useState('');
  const [aiLearned, setAiLearned] = useState('');

  // Review Gauntlet form state
  const [gDate, setGDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [gTarget, setGTarget] = useState('');
  const [gSeeded, setGSeeded] = useState(0);
  const [gCaught, setGCaught] = useState(0);
  const [gNotes, setGNotes] = useState('');

  // Scorer state (clean 0 defaults unless already assessed)
  const activeScorerPhase =
    phases.find((p) => p.id === selectedScorerPhaseId) ?? phases[0];
  const existingRecord = transferScores[activeScorerPhase.id];

  const [correctness, setCorrectness] = useState(
    existingRecord?.correctness ?? 0
  );
  const [reasoning, setReasoning] = useState(existingRecord?.reasoning ?? 0);
  const [debugging, setDebugging] = useState(existingRecord?.debugging ?? 0);
  const [communication, setCommunication] = useState(
    existingRecord?.communication ?? 0
  );
  const [criticalFailure, setCriticalFailure] = useState(
    existingRecord?.criticalFailure ?? false
  );
  const [scorerNotes, setScorerNotes] = useState(existingRecord?.notes ?? '');
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    const rec = transferScores[activeScorerPhase.id];
    setCorrectness(rec?.correctness ?? 0);
    setReasoning(rec?.reasoning ?? 0);
    setDebugging(rec?.debugging ?? 0);
    setCommunication(rec?.communication ?? 0);
    setCriticalFailure(rec?.criticalFailure ?? false);
    setScorerNotes(rec?.notes ?? '');
    setSavedBanner(false);
  }, [activeScorerPhase.id, transferScores]);

  // Lab notebook resolved phase & lab
  const resolvedLabPhase =
    phases.find((p) => p.id === selectedLabKey?.phaseId) ?? phases[0];
  const resolvedLab =
    resolvedLabPhase.labs.find((l) => l.id === selectedLabKey?.labId) ??
    resolvedLabPhase.labs[0];

  const totalScore = correctness + reasoning + debugging + communication;
  const isPassingScore = totalScore >= 80 && !criticalFailure;

  async function copyText(key: string, value: string) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  }

  function formatStudyMarkdown(entries: StudyLogEntry[]): string {
    return entries
      .map(
        (e) => `## ${e.weekAndHours} (${e.createdAt})
- **Feature shipped:** ${e.featureShipped}
- **Concept in my own words:** ${e.conceptInOwnWords}
- **What failed & how I investigated:** ${e.whatFailedAndInvestigation}
- **Predictions I got wrong:** ${e.wrongPredictions}
- **AI mode used & verified:** ${e.aiModeAndVerified}
- **Security observation:** ${e.securityObservation}
- **Unanswered & next goal:** ${e.unansweredAndNextGoal}
- **7–14 day independent retry:** ${e.independentRetry}`
      )
      .join('\n\n---\n\n');
  }

  function handleStudySubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!weekAndHours.trim() || !featureShipped.trim()) return;
    onAddStudyLog({
      weekAndHours: weekAndHours.trim(),
      featureShipped: featureShipped.trim(),
      conceptInOwnWords: conceptInOwnWords.trim(),
      whatFailedAndInvestigation: whatFailedAndInvestigation.trim(),
      wrongPredictions: wrongPredictions.trim(),
      aiModeAndVerified: aiModeAndVerified.trim(),
      securityObservation: securityObservation.trim(),
      unansweredAndNextGoal: unansweredAndNextGoal.trim(),
      independentRetry: independentRetry.trim(),
    });
    setWeekAndHours('');
    setFeatureShipped('');
    setConceptInOwnWords('');
    setWhatFailedAndInvestigation('');
    setWrongPredictions('');
    setAiModeAndVerified('');
    setSecurityObservation('');
    setUnansweredAndNextGoal('');
    setIndependentRetry('');
  }

  function handleAiLogSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!aiTask.trim()) return;
    onAddAiLog({
      date: aiDate,
      task: aiTask.trim(),
      whatAiGotWrong: aiWrong.trim(),
      whatYouCaughtAndHow: aiCaught.trim(),
      whatYouChanged: aiChanged.trim(),
      whatYouLearned: aiLearned.trim(),
    });
    setAiTask('');
    setAiWrong('');
    setAiCaught('');
    setAiChanged('');
    setAiLearned('');
  }

  function handleGauntletSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!gTarget.trim() || gSeeded <= 0) return;
    onAddGauntlet({
      date: gDate,
      targetName: gTarget.trim(),
      defectsSeeded: Math.max(1, gSeeded),
      defectsCaught: Math.min(Math.max(0, gCaught), Math.max(1, gSeeded)),
      notes: gNotes.trim(),
    });
    setGTarget('');
    setGSeeded(0);
    setGCaught(0);
    setGNotes('');
  }

  function handleSaveScorer(e: React.FormEvent) {
    e.preventDefault();
    onSaveTransferScore({
      phaseId: activeScorerPhase.id,
      correctness,
      reasoning,
      debugging,
      communication,
      criticalFailure,
      notes: scorerNotes.trim(),
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  }

  return (
    <div className="flex flex-col gap-xl max-w-[1440px] mx-auto">
      {/* Header + Sub-tabs */}
      <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
        <div className="flex flex-wrap items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Logs, Concept Lab Notebook &amp; Transfer Scorer
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Standardized Sentinel learning tools: weekly STUDY_LOG.md entries, 6-field No-AI Concept Labs, AI_LOG.md &amp; Review Gauntlet tracking, and the 100-point Independent Transfer Scorer synced directly to phase gates.
            </p>
          </div>
          <span className="px-md py-xs rounded-sm bg-secondary-tint border border-secondary-border font-mono text-mono-xs text-secondary tabular-nums">
            Pass Gate: ≥ 80 / 100 (No AI)
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Logs and rubrics tools"
          className="inline-flex flex-wrap items-center gap-xs p-xs rounded-md bg-zinc-ground border border-zinc-border self-start"
        >
          {SUB_TABS.map((t) => {
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onChangeSubTab(t.id)}
                className={`px-md py-xs rounded font-label text-label-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-surface-container-high text-on-surface border-zinc-highlight'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* SUB-TAB 1: STUDY_LOG.md */}
      {subTab === 'study' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <form
            onSubmit={handleStudySubmit}
            className="lg:col-span-5 rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md"
          >
            <div className="flex items-center gap-sm">
              <BookMarked className="w-4 h-4 text-primary" aria-hidden="true" />
              <h3 className="font-headline text-headline-md text-on-surface">
                New Weekly STUDY_LOG.md Entry
              </h3>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                1. Week &amp; Hours Logged *
              </label>
              <input
                type="text"
                required
                value={weekAndHours}
                onChange={(e) => setWeekAndHours(e.target.value)}
                placeholder="e.g., Week 5 • 14 hrs"
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                2. Feature Shipped *
              </label>
              <input
                type="text"
                required
                value={featureShipped}
                onChange={(e) => setFeatureShipped(e.target.value)}
                placeholder="e.g., Batched telemetry ingest worker with idempotency key"
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                3. Key Concept in My Own Words
              </label>
              <textarea
                rows={2}
                value={conceptInOwnWords}
                onChange={(e) => setConceptInOwnWords(e.target.value)}
                placeholder="Explain the core mechanism without copying docs..."
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                4. What Failed &amp; How I Investigated
              </label>
              <textarea
                rows={2}
                value={whatFailedAndInvestigation}
                onChange={(e) => setWhatFailedAndInvestigation(e.target.value)}
                placeholder="Root cause, logs, measurements, and profiler findings..."
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                5. Predictions I Got Wrong
              </label>
              <input
                type="text"
                value={wrongPredictions}
                onChange={(e) => setWrongPredictions(e.target.value)}
                placeholder="Mental model bug caught during a Concept Lab..."
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  6. AI Mode &amp; Verified
                </label>
                <input
                  type="text"
                  value={aiModeAndVerified}
                  onChange={(e) => setAiModeAndVerified(e.target.value)}
                  placeholder="Guided / Delegated + checks..."
                  className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  7. Security Observation
                </label>
                <input
                  type="text"
                  value={securityObservation}
                  onChange={(e) => setSecurityObservation(e.target.value)}
                  placeholder="Tenant check, secret hygiene..."
                  className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                8. Unanswered Questions &amp; Next Goal
              </label>
              <input
                type="text"
                value={unansweredAndNextGoal}
                onChange={(e) => setUnansweredAndNextGoal(e.target.value)}
                placeholder="Next experiment or milestone..."
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                9. 7–14 Day Independent Retry Target
              </label>
              <input
                type="text"
                value={independentRetry}
                onChange={(e) => setIndependentRetry(e.target.value)}
                placeholder="Task to rebuild cleanly with no AI next week..."
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Append Entry to STUDY_LOG.md</span>
            </button>
          </form>

          <section className="lg:col-span-7 flex flex-col gap-md">
            <div className="rounded-md bg-surface border border-zinc-border px-xl py-md flex flex-wrap items-center justify-between gap-sm">
              <span className="font-headline text-headline-md text-on-surface">
                Saved Entries ({studyLogs.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  copyText('all-study', formatStudyMarkdown(studyLogs))
                }
                disabled={studyLogs.length === 0}
                className="inline-flex items-center gap-xs px-sm py-xs rounded bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface hover:bg-surface-container-high disabled:opacity-50 cursor-pointer"
              >
                {copiedId === 'all-study' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                    <span className="text-secondary">Copied All Markdown</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy All as Markdown</span>
                  </>
                )}
              </button>
            </div>

            {studyLogs.length === 0 ? (
              <div className="rounded-md bg-surface border border-zinc-border p-xl text-center font-body text-body-sm text-on-surface-variant">
                No STUDY_LOG.md entries yet. Add your first weekly reflection on the left.
              </div>
            ) : (
              studyLogs.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-sm pb-sm border-b border-zinc-border">
                    <div className="flex items-center gap-sm">
                      <span className="px-sm py-0.5 rounded-sm bg-primary-tint border border-primary-border font-mono text-mono-xs text-primary">
                        {entry.weekAndHours}
                      </span>
                      <span className="font-mono text-mono-xs text-on-surface-variant">
                        {entry.createdAt}
                      </span>
                    </div>
                    <div className="flex items-center gap-xs">
                      <button
                        type="button"
                        onClick={() =>
                          copyText(entry.id, formatStudyMarkdown([entry]))
                        }
                        className="px-sm py-0.5 rounded border border-zinc-border bg-surface-container font-mono text-mono-xs text-on-surface-variant hover:text-on-surface cursor-pointer"
                      >
                        {copiedId === entry.id ? 'Copied ✓' : 'Copy MD'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteStudyLog(entry.id)}
                        aria-label="Delete study log entry"
                        className="w-7 h-7 inline-flex items-center justify-center rounded text-on-surface-variant hover:text-error hover:bg-error-tint cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <p className="font-label text-label-lg text-on-surface">
                    {entry.featureShipped}
                  </p>
                  {entry.conceptInOwnWords && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      <strong className="text-on-surface">Concept:</strong>{' '}
                      {entry.conceptInOwnWords}
                    </p>
                  )}
                  {entry.whatFailedAndInvestigation && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      <strong className="text-on-surface">Failed &amp; Investigated:</strong>{' '}
                      {entry.whatFailedAndInvestigation}
                    </p>
                  )}
                  {entry.wrongPredictions && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      <strong className="text-amber">Wrong Prediction:</strong>{' '}
                      {entry.wrongPredictions}
                    </p>
                  )}
                  {entry.securityObservation && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      <strong className="text-error">Security:</strong>{' '}
                      {entry.securityObservation}
                    </p>
                  )}
                  {entry.independentRetry && (
                    <p className="font-mono text-mono-xs text-secondary pt-xs">
                      7–14d Retry: {entry.independentRetry}
                    </p>
                  )}
                </article>
              ))
            )}

            {/* Your Next 7 Days (Pages 41-42) */}
            <section className="rounded-md bg-surface border border-zinc-border overflow-hidden">
              <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex flex-wrap items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <CalendarCheck2 className="w-4 h-4 text-secondary" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Section 12: Your Next 7 Days (Pages 41–42)
                  </h3>
                </div>
                <span className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-secondary tabular-nums">
                  {NEXT_7_DAYS_ITEMS.filter((i) => next7DaysDone[i.id]).length} /{' '}
                  {NEXT_7_DAYS_ITEMS.length}
                </span>
              </header>
              <div className="divide-y divide-zinc-border">
                {NEXT_7_DAYS_ITEMS.map((step, idx) => {
                  const checked = Boolean(next7DaysDone[step.id]);
                  return (
                    <label
                      key={step.id}
                      className="px-xl py-md flex items-start gap-md hover:bg-surface-container-low cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleNext7Days(step.id)}
                        className="mt-1 w-4 h-4 shrink-0 rounded-sm bg-zinc-ground border-zinc-border accent-emerald-500 cursor-pointer"
                      />
                      <span
                        className={`font-body text-body-sm ${
                          checked
                            ? 'line-through text-on-surface-variant'
                            : 'text-on-surface'
                        }`}
                      >
                        <span className="font-mono text-mono-xs text-primary mr-xs">
                          0{idx + 1}.
                        </span>
                        {step.text}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Study Habits & 4-Step Learning Loop (Page 9) */}
            <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
              <h3 className="font-headline text-headline-md text-on-surface">
                Section 5: The 4-Step Learning Loop &amp; Study Habits
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                {LEARNING_LOOP_STEPS.map((st) => (
                  <div
                    key={st}
                    className="p-md rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface"
                  >
                    {st}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm pt-sm border-t border-zinc-border">
                {STUDY_HABITS.map((h) => (
                  <div
                    key={h.title}
                    className="p-md rounded bg-surface-container-low border border-zinc-border flex flex-col gap-1"
                  >
                    <span className="font-label text-label-sm text-amber">
                      {h.title}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {h.detail}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* PDF Reminder */}
            <aside className="rounded-md bg-error-tint-soft border border-error-border p-lg flex items-start gap-md">
              <AlertTriangle className="w-4 h-4 text-error mt-0.5 shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-error uppercase">
                  A Reminder (Page 42)
                </span>
                <p className="font-body text-body-sm text-on-surface">{PDF_REMINDER}</p>
              </div>
            </aside>
          </section>
        </div>
      )}

      {/* SUB-TAB 2: CONCEPT LAB NOTEBOOK */}
      {subTab === 'labs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left selector */}
          <aside className="lg:col-span-4 rounded-md bg-surface border border-zinc-border overflow-hidden flex flex-col">
            <header className="px-lg py-md border-b border-zinc-border bg-surface-container-low flex items-center gap-sm">
              <FlaskConical className="w-4 h-4 text-amber" aria-hidden="true" />
              <h3 className="font-headline text-title-md text-on-surface">
                Select No-AI Concept Lab
              </h3>
            </header>
            <div className="p-md border-b border-zinc-border">
              <select
                aria-label="Select phase for concept lab"
                value={resolvedLabPhase.id}
                onChange={(e) => {
                  const p = phases.find((ph) => ph.id === e.target.value) ?? phases[0];
                  onSelectLabKey({
                    phaseId: p.id,
                    labId: p.labs[0]?.id ?? '',
                  });
                }}
                className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-amber"
              >
                {phases.map((p) => (
                  <option key={p.id} value={p.id}>
                    Phase {p.number}: {p.shortTitle}
                  </option>
                ))}
              </select>
            </div>
            <div className="divide-y divide-zinc-border">
              {resolvedLabPhase.labs.map((l, idx) => {
                const isSelected = l.id === resolvedLab?.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() =>
                      onSelectLabKey({ phaseId: resolvedLabPhase.id, labId: l.id })
                    }
                    className={`w-full text-left px-lg py-md flex items-start gap-sm transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-amber-tint-soft text-on-surface'
                        : 'hover:bg-surface-container-low text-on-surface-variant'
                    }`}
                  >
                    <StatusNodeIcon status={l.status} />
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-mono-xs text-amber block">
                        LAB {idx + 1}
                      </span>
                      <span className="font-body text-body-sm text-on-surface">
                        {l.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right 6-field Lab Editor */}
          {resolvedLab && (
            <section className="lg:col-span-8 rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-lg">
              <div className="flex flex-wrap items-start justify-between gap-md pb-md border-b border-zinc-border">
                <div className="flex flex-col gap-xs max-w-prose">
                  <span className="font-mono text-mono-xs text-amber uppercase">
                    Phase {resolvedLabPhase.number} • No AI Allowed (1–3 hrs)
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {resolvedLab.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateLabDetails(resolvedLabPhase.id, resolvedLab.id, {
                      status: cycleStatus(resolvedLab.status) as ItemStatus,
                    })
                  }
                  className="inline-flex items-center gap-sm px-md py-xs rounded border border-zinc-border bg-surface-container hover:bg-surface-container-high font-mono text-mono-xs text-on-surface cursor-pointer"
                >
                  <StatusNodeIcon status={resolvedLab.status} />
                  <span>
                    {resolvedLab.status === 'completed'
                      ? 'Completed'
                      : resolvedLab.status === 'in_progress'
                      ? 'In Progress'
                      : 'Not Started'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                    1. Question
                  </label>
                  <textarea
                    rows={3}
                    value={resolvedLab.question}
                    onChange={(e) =>
                      onUpdateLabDetails(resolvedLabPhase.id, resolvedLab.id, {
                        question: e.target.value,
                      })
                    }
                    placeholder="What exact behavior or bottleneck are you testing?"
                    className="w-full p-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-amber"
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-mono-xs text-amber uppercase">
                    2. Prediction (Write BEFORE running)
                  </label>
                  <textarea
                    rows={3}
                    value={resolvedLab.prediction}
                    onChange={(e) =>
                      onUpdateLabDetails(resolvedLabPhase.id, resolvedLab.id, {
                        prediction: e.target.value,
                      })
                    }
                    placeholder="Predict output, status code, or timing before running code..."
                    className="w-full p-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-amber"
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                    3. Experiment (Commands / Code)
                  </label>
                  <textarea
                    rows={3}
                    value={resolvedLab.experiment}
                    onChange={(e) =>
                      onUpdateLabDetails(resolvedLabPhase.id, resolvedLab.id, {
                        experiment: e.target.value,
                      })
                    }
                    placeholder="Exact reproducer script, SQL EXPLAIN, or CLI flags..."
                    className="w-full p-sm rounded bg-zinc-ground border border-zinc-border font-mono text-mono-xs text-on-surface focus:outline-none focus:border-amber"
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-mono-xs text-secondary uppercase">
                    4. Observed Result
                  </label>
                  <textarea
                    rows={3}
                    value={resolvedLab.result}
                    onChange={(e) =>
                      onUpdateLabDetails(resolvedLabPhase.id, resolvedLab.id, {
                        result: e.target.value,
                      })
                    }
                    placeholder="What actually happened and exact numbers observed..."
                    className="w-full p-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-amber"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  5. What Surprised Me
                </label>
                <input
                  type="text"
                  value={resolvedLab.surprised}
                  onChange={(e) =>
                    onUpdateLabDetails(resolvedLabPhase.id, resolvedLab.id, {
                      surprised: e.target.value,
                    })
                  }
                  placeholder="Where did reality diverge from your prediction?"
                  className="w-full p-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-amber"
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label className="font-mono text-mono-xs text-primary uppercase">
                  6. Explain It in Three Sentences (No Notes)
                </label>
                <textarea
                  rows={3}
                  value={resolvedLab.threeSentences}
                  onChange={(e) =>
                    onUpdateLabDetails(resolvedLabPhase.id, resolvedLab.id, {
                      threeSentences: e.target.value,
                    })
                  }
                  placeholder="Distill the core mental model into three clear sentences..."
                  className="w-full p-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
            </section>
          )}
        </div>
      )}

      {/* SUB-TAB 3: AI_LOG.md & REVIEW GAUNTLET */}
      {subTab === 'ailog' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-start">
          {/* AI_LOG.md */}
          <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-lg">
            <div className="flex items-center gap-sm">
              <Bot className="w-5 h-5 text-primary" aria-hidden="true" />
              <h3 className="font-headline text-headline-md text-on-surface">
                AI_LOG.md (Delegated Mode Audit)
              </h3>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Every time you delegate a bounded ticket to AI in Phase 2+, log what it got wrong, how you caught it, and what changed before merge.
            </p>

            <form onSubmit={handleAiLogSubmit} className="flex flex-col gap-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm">
                <input
                  type="date"
                  value={aiDate}
                  onChange={(e) => setAiDate(e.target.value)}
                  className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-mono text-mono-xs text-on-surface"
                />
                <input
                  type="text"
                  required
                  value={aiTask}
                  onChange={(e) => setAiTask(e.target.value)}
                  placeholder="Delegated ticket / PR scope *"
                  className="sm:col-span-2 px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface"
                />
              </div>
              <input
                type="text"
                value={aiWrong}
                onChange={(e) => setAiWrong(e.target.value)}
                placeholder="What AI got wrong or missed (edge case, auth, N+1)..."
                className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface"
              />
              <input
                type="text"
                value={aiCaught}
                onChange={(e) => setAiCaught(e.target.value)}
                placeholder="What you caught and how (unit test, EXPLAIN, grep)..."
                className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <input
                  type="text"
                  value={aiChanged}
                  onChange={(e) => setAiChanged(e.target.value)}
                  placeholder="What you changed before commit..."
                  className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface"
                />
                <input
                  type="text"
                  value={aiLearned}
                  onChange={(e) => setAiLearned(e.target.value)}
                  placeholder="Lesson learned / AGENTS.md rule added..."
                  className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Log AI Review Event</span>
              </button>
            </form>

            <div className="divide-y divide-zinc-border border-t border-zinc-border pt-sm">
              {aiLogs.length === 0 ? (
                <p className="py-md font-body text-body-sm text-on-surface-variant text-center">
                  No AI_LOG.md records yet.
                </p>
              ) : (
                aiLogs.map((log) => (
                  <div key={log.id} className="py-md flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-sm">
                      <span className="font-label text-label-lg text-on-surface">
                        {log.task}
                      </span>
                      <div className="flex items-center gap-xs shrink-0">
                        <span className="font-mono text-mono-xs text-on-surface-variant">
                          {log.date}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDeleteAiLog(log.id)}
                          aria-label="Delete AI log"
                          className="w-6 h-6 inline-flex items-center justify-center rounded text-on-surface-variant hover:text-error cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    {log.whatAiGotWrong && (
                      <p className="font-body text-body-sm text-on-surface-variant">
                        <strong className="text-error">AI Defect:</strong>{' '}
                        {log.whatAiGotWrong}
                      </p>
                    )}
                    {log.whatYouCaughtAndHow && (
                      <p className="font-body text-body-sm text-on-surface-variant">
                        <strong className="text-secondary">Caught Via:</strong>{' '}
                        {log.whatYouCaughtAndHow}
                      </p>
                    )}
                    {log.whatYouChanged && (
                      <p className="font-body text-body-sm text-on-surface-variant">
                        <strong className="text-on-surface">Changed:</strong>{' '}
                        {log.whatYouChanged}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Review Gauntlet */}
          <section className="rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-lg">
            <div className="flex items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <ShieldAlert className="w-5 h-5 text-amber" aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-on-surface">
                  Review Gauntlet Tracker (≥ 80% Pass)
                </h3>
              </div>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Weekly defect-detection drills on seeded AI PRs (bugs, race conditions, BOLA, prompt injection). Target ≥80% catch rate before expanding Delegated AI scope.
            </p>

            <form onSubmit={handleGauntletSubmit} className="flex flex-col gap-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm">
                <input
                  type="date"
                  value={gDate}
                  onChange={(e) => setGDate(e.target.value)}
                  className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-mono text-mono-xs text-on-surface"
                />
                <input
                  type="text"
                  required
                  value={gTarget}
                  onChange={(e) => setGTarget(e.target.value)}
                  placeholder="PR / Module Reviewed *"
                  className="sm:col-span-2 px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface"
                />
              </div>

              <div className="grid grid-cols-2 gap-sm">
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-mono-xs text-on-surface-variant">
                    Defects Seeded
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={gSeeded === 0 ? '' : gSeeded}
                    onChange={(e) => setGSeeded(Math.max(0, Number(e.target.value) || 0))}
                    placeholder="e.g., 5"
                    className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-mono text-mono-xs text-on-surface tabular-nums"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-mono-xs text-on-surface-variant">
                    Defects Caught
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={gSeeded === 0 && gCaught === 0 ? '' : gCaught}
                    onChange={(e) => setGCaught(Math.max(0, Number(e.target.value) || 0))}
                    placeholder="e.g., 4"
                    className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-mono text-mono-xs text-on-surface tabular-nums"
                  />
                </div>
              </div>

              <input
                type="text"
                value={gNotes}
                onChange={(e) => setGNotes(e.target.value)}
                placeholder="Missed defect pattern or rule to verify next time..."
                className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface"
              />

              <button
                type="submit"
                disabled={gSeeded <= 0 || !gTarget.trim()}
                className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-amber-tint text-amber font-label text-label-sm border border-amber-border hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Record Gauntlet Run</span>
              </button>
            </form>

            <div className="divide-y divide-zinc-border border-t border-zinc-border pt-sm">
              {gauntlets.length === 0 ? (
                <p className="py-md font-body text-body-sm text-on-surface-variant text-center">
                  No Review Gauntlet sessions recorded yet.
                </p>
              ) : (
                gauntlets.map((g) => {
                  const pct = Math.round((g.defectsCaught / g.defectsSeeded) * 100);
                  const passed = pct >= 80;
                  return (
                    <div
                      key={g.id}
                      className="py-md flex items-start justify-between gap-sm"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-sm">
                          <span className="font-label text-label-lg text-on-surface">
                            {g.targetName}
                          </span>
                          <span
                            className={`px-sm py-0.5 rounded-sm border font-mono text-mono-xs tabular-nums ${
                              passed
                                ? 'bg-secondary-tint text-secondary border-secondary-border'
                                : 'bg-error-tint text-error border-error-border'
                            }`}
                          >
                            {g.defectsCaught}/{g.defectsSeeded} ({pct}%{' '}
                            {passed ? 'PASS' : 'RETEST'})
                          </span>
                        </div>
                        {g.notes && (
                          <p className="font-body text-body-sm text-on-surface-variant mt-xs">
                            {g.notes}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteGauntlet(g.id)}
                        aria-label="Delete gauntlet entry"
                        className="w-6 h-6 inline-flex items-center justify-center rounded text-on-surface-variant hover:text-error cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* Four AI Modes + Delegated Rules + Agent Ticket Outline (Pages 10 & 39) */}
          <section className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <div className="lg:col-span-7 rounded-md bg-surface border border-zinc-border overflow-x-auto">
              <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Section 6: Four AI Modes &amp; Delegated-Mode Rules (Page 10)
                </h3>
              </header>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-border bg-zinc-ground font-mono text-mono-xs text-on-surface-variant uppercase">
                    <th className="px-lg py-sm">Mode</th>
                    <th className="px-lg py-sm">When Used</th>
                    <th className="px-lg py-sm">What Is Allowed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-border">
                  {AI_MODES_TABLE.map((m) => (
                    <tr key={m.mode} className="hover:bg-surface-container-low">
                      <td className="px-lg py-md font-mono text-mono-xs text-primary whitespace-nowrap">
                        {m.mode}
                      </td>
                      <td className="px-lg py-md font-body text-body-sm text-on-surface-variant">
                        {m.when}
                      </td>
                      <td className="px-lg py-md font-body text-body-sm text-on-surface">
                        {m.allowed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-xl border-t border-zinc-border flex flex-col gap-xs">
                <span className="font-mono text-mono-xs text-amber uppercase">
                  Rules for Delegated Mode (Phase 2+ Verified Areas)
                </span>
                <ol className="flex flex-col gap-xs">
                  {DELEGATED_MODE_RULES.map((rule, i) => (
                    <li
                      key={rule}
                      className="font-body text-body-sm text-on-surface-variant flex items-start gap-sm"
                    >
                      <span className="font-mono text-mono-xs text-amber shrink-0">
                        0{i + 1}.
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-md">
              <div className="flex flex-wrap items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <FileCode2 className="w-4 h-4 text-primary" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Agent Ticket Template (Page 39)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      'agent-ticket',
                      PDF_OUTLINES.agentTicket
                        .split(' • ')
                        .map((s) => `- **${s.replace(/\.$/, '')}:** `)
                        .join('\n')
                    )
                  }
                  className="inline-flex items-center gap-xs px-sm py-xs rounded bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface hover:bg-surface-container-high cursor-pointer"
                >
                  {copiedId === 'agent-ticket' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                      <span className="text-secondary">Copied MD</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Template</span>
                    </>
                  )}
                </button>
              </div>
              <ol className="flex flex-col gap-xs">
                {PDF_OUTLINES.agentTicket.split(' • ').map((line, i) => (
                  <li
                    key={line}
                    className="px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface flex items-start gap-sm"
                  >
                    <span className="font-mono text-mono-xs text-primary shrink-0">
                      0{i + 1}.
                    </span>
                    <span>{line.replace(/\.$/, '')}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 4: 100-POINT INDEPENDENT TRANSFER SCORER */}
      {subTab === 'scorer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Phase selector & pass status */}
          <aside className="lg:col-span-4 rounded-md bg-surface border border-zinc-border overflow-hidden flex flex-col">
            <header className="px-lg py-md border-b border-zinc-border bg-surface-container-low flex items-center gap-sm">
              <Award className="w-4 h-4 text-primary" aria-hidden="true" />
              <h3 className="font-headline text-title-md text-on-surface">
                Phase 7–14d Gate Scores
              </h3>
            </header>
            <div className="divide-y divide-zinc-border">
              {phases.map((p) => {
                const rec = transferScores[p.id];
                const recTotal = rec
                  ? rec.correctness +
                    rec.reasoning +
                    rec.debugging +
                    rec.communication
                  : null;
                const passed = Boolean(noAiPassed[p.id]);
                const selected = p.id === activeScorerPhase.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectScorerPhase(p.id)}
                    className={`w-full text-left px-lg py-sm flex items-center justify-between gap-sm transition-colors cursor-pointer ${
                      selected
                        ? 'bg-primary-tint-subtle text-on-surface'
                        : 'hover:bg-surface-container-low text-on-surface-variant'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-mono-xs text-primary block">
                        PHASE {p.number}
                      </span>
                      <span className="font-body text-body-sm text-on-surface truncate block">
                        {p.shortTitle}
                      </span>
                    </div>
                    <span
                      className={`px-sm py-0.5 rounded-sm border font-mono text-mono-xs tabular-nums shrink-0 ${
                        passed
                          ? 'bg-secondary-tint text-secondary border-secondary-border'
                          : 'bg-surface-container text-on-surface-variant border-zinc-border'
                      }`}
                    >
                      {recTotal !== null ? `${recTotal}/100` : passed ? 'PASS' : '—'}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* 100-Point Rubric Form */}
          <form
            onSubmit={handleSaveScorer}
            className="lg:col-span-8 rounded-md bg-surface border border-zinc-border p-xl flex flex-col gap-lg"
          >
            <div className="flex flex-wrap items-start justify-between gap-md pb-md border-b border-zinc-border">
              <div className="flex flex-col gap-xs max-w-prose">
                <span className="font-mono text-mono-xs text-primary uppercase">
                  Phase {activeScorerPhase.number} • No-AI Transfer Check (7–14 Days Later)
                </span>
                <p className="font-body text-body-md text-on-surface">
                  {activeScorerPhase.noAiCheck}
                </p>
              </div>
              <div
                className={`px-md py-sm rounded border text-right shrink-0 ${
                  isPassingScore
                    ? 'bg-secondary-tint border-secondary-border text-secondary'
                    : 'bg-error-tint border-error-border text-error'
                }`}
              >
                <span className="font-mono text-headline-md tabular-nums block">
                  {totalScore} / 100
                </span>
                <span className="font-mono text-mono-xs uppercase">
                  {isPassingScore ? 'PASS (≥ 80)' : 'RETEST WITHIN 1 WEEK'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <div className="rounded bg-zinc-ground border border-zinc-border p-md flex flex-col gap-xs">
                <div className="flex items-center justify-between font-mono text-mono-xs">
                  <label htmlFor="sc-correct" className="text-on-surface">
                    Correctness + Tests (0–40)
                  </label>
                  <span className="text-primary tabular-nums">{correctness} / 40</span>
                </div>
                <input
                  id="sc-correct"
                  type="range"
                  min={0}
                  max={40}
                  value={correctness}
                  onChange={(e) => setCorrectness(Number(e.target.value))}
                  className="accent-indigo-500 cursor-pointer"
                />
                <span className="font-body text-body-sm text-on-surface-variant">
                  New variation task runs + error/failure case tested cleanly.
                </span>
              </div>

              <div className="rounded bg-zinc-ground border border-zinc-border p-md flex flex-col gap-xs">
                <div className="flex items-center justify-between font-mono text-mono-xs">
                  <label htmlFor="sc-reason" className="text-on-surface">
                    Reasoning &amp; Tradeoffs (0–25)
                  </label>
                  <span className="text-primary tabular-nums">{reasoning} / 25</span>
                </div>
                <input
                  id="sc-reason"
                  type="range"
                  min={0}
                  max={25}
                  value={reasoning}
                  onChange={(e) => setReasoning(Number(e.target.value))}
                  className="accent-indigo-500 cursor-pointer"
                />
                <span className="font-body text-body-sm text-on-surface-variant">
                  Explains logic, invariants, and data flow with zero AI.
                </span>
              </div>

              <div className="rounded bg-zinc-ground border border-zinc-border p-md flex flex-col gap-xs">
                <div className="flex items-center justify-between font-mono text-mono-xs">
                  <label htmlFor="sc-debug" className="text-on-surface">
                    Debugging From Evidence (0–20)
                  </label>
                  <span className="text-primary tabular-nums">{debugging} / 20</span>
                </div>
                <input
                  id="sc-debug"
                  type="range"
                  min={0}
                  max={20}
                  value={debugging}
                  onChange={(e) => setDebugging(Number(e.target.value))}
                  className="accent-indigo-500 cursor-pointer"
                />
                <span className="font-body text-body-sm text-on-surface-variant">
                  Isolates and fixes injected failure from logs/metrics.
                </span>
              </div>

              <div className="rounded bg-zinc-ground border border-zinc-border p-md flex flex-col gap-xs">
                <div className="flex items-center justify-between font-mono text-mono-xs">
                  <label htmlFor="sc-comm" className="text-on-surface">
                    Communication Walkthrough (0–15)
                  </label>
                  <span className="text-primary tabular-nums">{communication} / 15</span>
                </div>
                <input
                  id="sc-comm"
                  type="range"
                  min={0}
                  max={15}
                  value={communication}
                  onChange={(e) => setCommunication(Number(e.target.value))}
                  className="accent-indigo-500 cursor-pointer"
                />
                <span className="font-body text-body-sm text-on-surface-variant">
                  Concise spoken/written walkthrough of behavior &amp; risks.
                </span>
              </div>
            </div>

            <label className="rounded border border-error-border bg-error-tint-soft p-md flex items-center gap-md cursor-pointer">
              <input
                type="checkbox"
                checked={criticalFailure}
                onChange={(e) => setCriticalFailure(e.target.checked)}
                className="w-4 h-4 rounded-sm accent-rose-500 cursor-pointer"
              />
              <span className="font-body text-body-sm text-on-surface">
                <strong className="text-error">Critical Safety/Correctness Override:</strong>{' '}
                Check if task exposed tenant leakage, unvalidated command execution, or silent data corruption (forces Retest).
              </span>
            </label>

            <div className="flex flex-col gap-xs">
              <label
                htmlFor="scorer-notes"
                className="font-mono text-mono-xs text-on-surface-variant uppercase"
              >
                Evaluator Notes &amp; Next Practice Target
              </label>
              <textarea
                id="scorer-notes"
                rows={2}
                value={scorerNotes}
                onChange={(e) => setScorerNotes(e.target.value)}
                placeholder="Where did you hesitate without AI? What needs a 7-day retest?"
                className="w-full p-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-md">
              <span className="font-mono text-mono-xs text-secondary">
                {savedBanner
                  ? `Saved to Phase ${activeScorerPhase.number} & synced No-AI ≥80 gate ✓`
                  : 'Saving automatically updates the No-AI ≥80 gate on the Roadmap Graph.'}
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-xs px-lg py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 cursor-pointer"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Save Assessment &amp; Sync Gate</span>
              </button>
            </div>
          </form>

          {/* Definition of Done for Every Phase (Page 38) */}
          <section className="lg:col-span-12 rounded-md bg-surface border border-zinc-border overflow-hidden">
            <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex flex-wrap items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <CheckSquare className="w-4 h-4 text-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-on-surface">
                  Definition of Done for Every Phase (Page 38)
                </h3>
              </div>
              <span className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-secondary tabular-nums">
                {DEFINITION_OF_DONE.filter((d) => definitionOfDone[d.id]).length} /{' '}
                {DEFINITION_OF_DONE.length}
              </span>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-zinc-border">
              {DEFINITION_OF_DONE.map((item, idx) => {
                const checked = Boolean(definitionOfDone[item.id]);
                return (
                  <label
                    key={item.id}
                    className="bg-surface p-lg flex items-start gap-md hover:bg-surface-container-low cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleDefinitionOfDone(item.id)}
                      className="mt-1 w-4 h-4 shrink-0 rounded-sm bg-zinc-ground border-zinc-border accent-emerald-500 cursor-pointer"
                    />
                    <span
                      className={`font-body text-body-sm ${
                        checked
                          ? 'line-through text-on-surface-variant'
                          : 'text-on-surface'
                      }`}
                    >
                      <span className="font-mono text-mono-xs text-primary mr-xs">
                        0{idx + 1}.
                      </span>
                      {item.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
