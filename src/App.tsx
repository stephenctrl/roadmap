import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { AccountModal, type SyncConflict } from './components/AccountModal';
import { AimlView } from './components/AimlView';
import { DiagramView } from './components/DiagramView';
import { ItemDrawer } from './components/ItemDrawer';
import { JsonModal } from './components/JsonModal';
import { LogsView } from './components/LogsView';
import { PhaseSidebar } from './components/PhaseSidebar';
import { PhasesView } from './components/PhasesView';
import { PortfolioView } from './components/PortfolioView';
import { SecurityView } from './components/SecurityView';
import { TopNav } from './components/TopNav';
import {
  LAST_SYNCED_USER_KEY,
  LOCAL_UPDATED_AT_KEY,
  STORAGE_KEY,
  cycleStatus,
  getGlobalStats,
  hasLocalProgress,
  loadRoadmapState,
  mergeRoadmapState,
} from './data/roadmapData';
import {
  fetchRemoteRoadmapState,
  getDisplayUsername,
  getSupabaseClient,
  upsertRemoteRoadmapState,
} from './lib/supabase';
import type {
  AiLogEntry,
  AimlFeatureStatus,
  DiagramFilter,
  DrawerTarget,
  ItemStatus,
  LabItem,
  LogsSubTab,
  PhaseData,
  PhaseFilter,
  ResourceTag,
  ReviewGauntletEntry,
  RoadmapState,
  StudyLogEntry,
  TransferAssessmentRecord,
  WorkspaceView,
} from './types/roadmap';

export default function App() {
  const [state, setState] = useState<RoadmapState>(() => loadRoadmapState());
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [drawerTarget, setDrawerTarget] = useState<DrawerTarget | null>(null);
  const [modalMode, setModalMode] = useState<'export' | 'import' | null>(null);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [localUpdatedAt, setLocalUpdatedAt] = useState<string | null>(() => {
    try {
      return localStorage.getItem(LOCAL_UPDATED_AT_KEY);
    } catch {
      return null;
    }
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncConflict, setSyncConflict] = useState<SyncConflict | null>(null);

  const remoteReadyUserIdRef = useRef<string | null>(null);
  const isApplyingRemoteRef = useRef(false);
  const hasMountedRef = useRef(false);
  const latestStateRef = useRef<RoadmapState>(state);
  latestStateRef.current = state;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!hasMountedRef.current) {
        hasMountedRef.current = true;
        return;
      }
      if (isApplyingRemoteRef.current) {
        isApplyingRemoteRef.current = false;
        return;
      }
      const nowIso = new Date().toISOString();
      localStorage.setItem(LOCAL_UPDATED_AT_KEY, nowIso);
      setLocalUpdatedAt(nowIso);
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const applyRemoteState = useCallback(
    (userId: string, remoteState: Partial<RoadmapState>, remoteUpdatedAt: string) => {
      const merged = mergeRoadmapState(remoteState);
      isApplyingRemoteRef.current = true;
      setState(merged);
      const ts = remoteUpdatedAt || new Date().toISOString();
      try {
        localStorage.setItem(LOCAL_UPDATED_AT_KEY, ts);
        localStorage.setItem(LAST_SYNCED_USER_KEY, userId);
      } catch {
        // Ignore storage quota errors
      }
      setLocalUpdatedAt(ts);
      setLastSyncedAt(ts);
      setSyncConflict(null);
      remoteReadyUserIdRef.current = userId;
    },
    []
  );

  const pushStateToCloud = useCallback(
    async (userId: string, payload: RoadmapState) => {
      const serverTs = await upsertRemoteRoadmapState(userId, payload);
      try {
        localStorage.setItem(LOCAL_UPDATED_AT_KEY, serverTs);
        localStorage.setItem(LAST_SYNCED_USER_KEY, userId);
      } catch {
        // Ignore storage quota errors
      }
      setLocalUpdatedAt(serverTs);
      setLastSyncedAt(serverTs);
      setSyncConflict(null);
      remoteReadyUserIdRef.current = userId;
    },
    []
  );

  const hydrateFromSupabase = useCallback(
    async (signedInUser: User, forcePull = false) => {
      setIsSyncing(true);
      setSyncError(null);
      try {
        const remote = await fetchRemoteRoadmapState(signedInUser.id);
        if (!remote) {
          await pushStateToCloud(signedInUser.id, latestStateRef.current);
          return;
        }

        if (forcePull) {
          applyRemoteState(signedInUser.id, remote.state, remote.updatedAt);
          return;
        }

        const localHasData = hasLocalProgress(latestStateRef.current);
        if (!localHasData) {
          applyRemoteState(signedInUser.id, remote.state, remote.updatedAt);
          return;
        }

        let lastSyncedUser: string | null = null;
        let storedLocalUpdatedAt: string | null = null;
        try {
          lastSyncedUser = localStorage.getItem(LAST_SYNCED_USER_KEY);
          storedLocalUpdatedAt = localStorage.getItem(LOCAL_UPDATED_AT_KEY);
        } catch {
          // Ignore storage read errors
        }

        if (lastSyncedUser === signedInUser.id) {
          const localMs = Date.parse(storedLocalUpdatedAt || '') || 0;
          const remoteMs = Date.parse(remote.updatedAt || '') || 0;
          if (localMs > remoteMs + 1500) {
            await pushStateToCloud(signedInUser.id, latestStateRef.current);
          } else if (remoteMs > localMs + 1500) {
            applyRemoteState(signedInUser.id, remote.state, remote.updatedAt);
          } else {
            setLastSyncedAt(remote.updatedAt || new Date().toISOString());
            setSyncConflict(null);
            remoteReadyUserIdRef.current = signedInUser.id;
          }
          return;
        }

        const mergedRemote = mergeRoadmapState(remote.state);
        if (JSON.stringify(mergedRemote) === JSON.stringify(latestStateRef.current)) {
          try {
            localStorage.setItem(LAST_SYNCED_USER_KEY, signedInUser.id);
          } catch {
            // Ignore
          }
          setLastSyncedAt(remote.updatedAt || new Date().toISOString());
          setSyncConflict(null);
          remoteReadyUserIdRef.current = signedInUser.id;
          return;
        }

        remoteReadyUserIdRef.current = null;
        setSyncConflict({
          remoteState: remote.state,
          remoteUpdatedAt: remote.updatedAt,
        });
        setIsAccountModalOpen(true);
      } catch (err) {
        setSyncError(
          err instanceof Error ? err.message : 'Unable to sync with Supabase.'
        );
      } finally {
        setIsSyncing(false);
      }
    },
    [applyRemoteState, pushStateToCloud]
  );

  useEffect(() => {
    const client = getSupabaseClient();
    if (!client) return;

    let mounted = true;

    void client.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const nextUser = data.session?.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        void hydrateFromSupabase(nextUser);
      }
    });

    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        if (remoteReadyUserIdRef.current !== nextUser.id) {
          void hydrateFromSupabase(nextUser);
        }
      } else {
        remoteReadyUserIdRef.current = null;
        setLastSyncedAt(null);
        setSyncError(null);
        setSyncConflict(null);
        try {
          localStorage.removeItem(LAST_SYNCED_USER_KEY);
        } catch {
          // Ignore
        }
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [hydrateFromSupabase]);

  useEffect(() => {
    if (!user || syncConflict || remoteReadyUserIdRef.current !== user.id) return;

    const timer = window.setTimeout(() => {
      setIsSyncing(true);
      setSyncError(null);
      void pushStateToCloud(user.id, state)
        .catch((err) => {
          setSyncError(
            err instanceof Error ? err.message : 'Unable to save to Supabase.'
          );
        })
        .finally(() => {
          setIsSyncing(false);
        });
    }, 700);

    return () => {
      window.clearTimeout(timer);
    };
  }, [state, user, syncConflict, pushStateToCloud]);

  useEffect(() => {
    const html = document.documentElement;
    if (state.theme === 'light') {
      html.classList.remove('dark');
      html.classList.add('light-theme');
    } else {
      html.classList.add('dark');
      html.classList.remove('light-theme');
    }
  }, [state.theme]);

  const activePhase =
    state.phases.find((p) => p.id === state.activePhaseId) || state.phases[0];
  const globalStats = getGlobalStats(state);

  function updatePhase(
    phaseId: string,
    updater: (phase: PhaseData) => PhaseData
  ) {
    setState((prev) => ({
      ...prev,
      phases: prev.phases.map((p) => (p.id === phaseId ? updater(p) : p)),
    }));
  }

  function handleToggleTheme() {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }

  function handleSelectView(view: WorkspaceView) {
    setState((prev) => ({ ...prev, activeView: view }));
  }

  function handleOpenPhase(phaseId: string) {
    setState((prev) => ({
      ...prev,
      activePhaseId: phaseId,
      activeView: 'phases',
    }));
    setIsSidebarOpen(false);
  }

  function handleChangeHours(phaseId: string, hours: number) {
    setState((prev) => ({
      ...prev,
      hoursLogged: { ...prev.hoursLogged, [phaseId]: hours },
    }));
  }

  function handleChangePhaseFilter(phaseFilter: PhaseFilter) {
    setState((prev) => ({ ...prev, phaseFilter }));
  }

  function handleCycleItemStatus(
    kind: 'concept' | 'lab' | 'milestone',
    phaseId: string,
    itemId: string
  ) {
    updatePhase(phaseId, (phase) => {
      if (kind === 'concept') {
        return {
          ...phase,
          concepts: phase.concepts.map((c) =>
            c.id === itemId ? { ...c, status: cycleStatus(c.status) } : c
          ),
        };
      }
      if (kind === 'lab') {
        return {
          ...phase,
          labs: phase.labs.map((l) =>
            l.id === itemId ? { ...l, status: cycleStatus(l.status) } : l
          ),
        };
      }
      return {
        ...phase,
        milestones: phase.milestones.map((m) =>
          m.id === itemId ? { ...m, status: cycleStatus(m.status) } : m
        ),
      };
    });
  }

  function handleSetItemStatus(
    kind: 'concept' | 'lab' | 'milestone',
    phaseId: string,
    itemId: string,
    status: ItemStatus
  ) {
    updatePhase(phaseId, (phase) => {
      if (kind === 'concept') {
        return {
          ...phase,
          concepts: phase.concepts.map((c) =>
            c.id === itemId ? { ...c, status } : c
          ),
        };
      }
      if (kind === 'lab') {
        return {
          ...phase,
          labs: phase.labs.map((l) =>
            l.id === itemId ? { ...l, status } : l
          ),
        };
      }
      return {
        ...phase,
        milestones: phase.milestones.map((m) =>
          m.id === itemId ? { ...m, status } : m
        ),
      };
    });
  }

  function handleToggleLabOpen(labId: string) {
    setState((prev) => ({
      ...prev,
      openLabs: { ...prev.openLabs, [labId]: !prev.openLabs[labId] },
    }));
  }

  function handleUpdateLabField(
    phaseId: string,
    labId: string,
    field: 'prediction' | 'result',
    value: string
  ) {
    updatePhase(phaseId, (phase) => ({
      ...phase,
      labs: phase.labs.map((l) =>
        l.id === labId ? { ...l, [field]: value } : l
      ),
    }));
  }

  function handleUpdateLabDetails(
    phaseId: string,
    labId: string,
    patch: Partial<LabItem>
  ) {
    updatePhase(phaseId, (phase) => ({
      ...phase,
      labs: phase.labs.map((l) => (l.id === labId ? { ...l, ...patch } : l)),
    }));
  }

  function handleToggleNoteOpen(milestoneId: string) {
    setState((prev) => ({
      ...prev,
      openNotes: { ...prev.openNotes, [milestoneId]: !prev.openNotes[milestoneId] },
    }));
  }

  function handleUpdateMilestoneNote(
    phaseId: string,
    milestoneId: string,
    note: string
  ) {
    updatePhase(phaseId, (phase) => ({
      ...phase,
      milestones: phase.milestones.map((m) =>
        m.id === milestoneId ? { ...m, note } : m
      ),
    }));
  }

  function handleToggleExplain(phaseId: string, explainId: string) {
    updatePhase(phaseId, (phase) => ({
      ...phase,
      explainPrompts: phase.explainPrompts.map((x) =>
        x.id === explainId ? { ...x, explained: !x.explained } : x
      ),
    }));
  }

  function handleToggleEvidence(phaseId: string, evidenceId: string) {
    updatePhase(phaseId, (phase) => ({
      ...phase,
      evidence: phase.evidence.map((e) =>
        e.id === evidenceId ? { ...e, done: !e.done } : e
      ),
    }));
  }

  function handleToggleGate(kind: 'security' | 'noai', phaseId: string) {
    if (kind === 'security') {
      setState((prev) => ({
        ...prev,
        securityVerified: {
          ...prev.securityVerified,
          [phaseId]: !prev.securityVerified[phaseId],
        },
      }));
    } else {
      setState((prev) => ({
        ...prev,
        noAiPassed: {
          ...prev.noAiPassed,
          [phaseId]: !prev.noAiPassed[phaseId],
        },
      }));
    }
  }

  function handleSaveResource(
    phaseId: string,
    resource: {
      id?: string;
      title: string;
      url: string;
      targetId: string;
      tag: ResourceTag;
    }
  ) {
    updatePhase(phaseId, (phase) => {
      if (resource.id) {
        return {
          ...phase,
          resources: phase.resources.map((r) =>
            r.id === resource.id
              ? {
                  ...r,
                  title: resource.title,
                  url: resource.url,
                  targetId: resource.targetId,
                  tag: resource.tag,
                }
              : r
          ),
        };
      }
      return {
        ...phase,
        resources: [
          ...phase.resources,
          {
            id: `res-${Date.now()}`,
            title: resource.title,
            url: resource.url,
            targetId: resource.targetId,
            tag: resource.tag,
          },
        ],
      };
    });
  }

  function handleDeleteResource(phaseId: string, resourceId: string) {
    updatePhase(phaseId, (phase) => ({
      ...phase,
      resources: phase.resources.filter((r) => r.id !== resourceId),
    }));
  }

  function handleOpenLabNotebook(phaseId: string, labId: string) {
    setState((prev) => ({
      ...prev,
      activeView: 'logs',
      logsSubTab: 'labs',
      selectedLabKey: { phaseId, labId },
    }));
  }

  function handleOpenTransferScorer(phaseId: string) {
    setState((prev) => ({
      ...prev,
      activeView: 'logs',
      logsSubTab: 'scorer',
      selectedScorerPhaseId: phaseId,
    }));
  }

  function handleChangeAimlStatus(id: string, status: AimlFeatureStatus) {
    setState((prev) => ({
      ...prev,
      aimlStatuses: { ...prev.aimlStatuses, [id]: status },
    }));
  }

  function handleTogglePrItem(itemId: string) {
    setState((prev) => ({
      ...prev,
      prChecklist: {
        ...prev.prChecklist,
        [itemId]: !prev.prChecklist[itemId],
      },
    }));
  }

  function handleTogglePortfolio(id: string) {
    setState((prev) => ({
      ...prev,
      portfolioDone: {
        ...prev.portfolioDone,
        [id]: !prev.portfolioDone[id],
      },
    }));
  }

  function handleToggleCutStep(step: number) {
    setState((prev) => ({
      ...prev,
      cutStepsEnabled: {
        ...prev.cutStepsEnabled,
        [step]: !prev.cutStepsEnabled[step],
      },
    }));
  }

  function handleToggleNext7Days(id: string) {
    setState((prev) => ({
      ...prev,
      next7DaysDone: {
        ...prev.next7DaysDone,
        [id]: !prev.next7DaysDone[id],
      },
    }));
  }

  function handleToggleSecurityRule(id: string) {
    setState((prev) => ({
      ...prev,
      securityRulesDone: {
        ...prev.securityRulesDone,
        [id]: !prev.securityRulesDone[id],
      },
    }));
  }

  function handleToggleDefinitionOfDone(id: string) {
    setState((prev) => ({
      ...prev,
      definitionOfDone: {
        ...prev.definitionOfDone,
        [id]: !prev.definitionOfDone[id],
      },
    }));
  }

  function handleToggleReadiness(id: string) {
    setState((prev) => ({
      ...prev,
      readinessDone: {
        ...prev.readinessDone,
        [id]: !prev.readinessDone[id],
      },
    }));
  }

  function handleAddStudyLog(entry: Omit<StudyLogEntry, 'id' | 'createdAt'>) {
    const newEntry: StudyLogEntry = {
      ...entry,
      id: `sl-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      studyLogs: [newEntry, ...prev.studyLogs],
    }));
  }

  function handleDeleteStudyLog(id: string) {
    setState((prev) => ({
      ...prev,
      studyLogs: prev.studyLogs.filter((s) => s.id !== id),
    }));
  }

  function handleAddAiLog(entry: Omit<AiLogEntry, 'id'>) {
    const newEntry: AiLogEntry = {
      ...entry,
      id: `al-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      aiLogs: [newEntry, ...prev.aiLogs],
    }));
  }

  function handleDeleteAiLog(id: string) {
    setState((prev) => ({
      ...prev,
      aiLogs: prev.aiLogs.filter((a) => a.id !== id),
    }));
  }

  function handleAddGauntlet(entry: Omit<ReviewGauntletEntry, 'id'>) {
    const newEntry: ReviewGauntletEntry = {
      ...entry,
      id: `rg-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      gauntlets: [newEntry, ...prev.gauntlets],
    }));
  }

  function handleDeleteGauntlet(id: string) {
    setState((prev) => ({
      ...prev,
      gauntlets: prev.gauntlets.filter((g) => g.id !== id),
    }));
  }

  function handleSaveTransferScore(record: TransferAssessmentRecord) {
    const total =
      record.correctness +
      record.reasoning +
      record.debugging +
      record.communication;
    const passed = total >= 80 && !record.criticalFailure;
    setState((prev) => ({
      ...prev,
      transferScores: {
        ...prev.transferScores,
        [record.phaseId]: record,
      },
      noAiPassed: {
        ...prev.noAiPassed,
        [record.phaseId]: passed,
      },
    }));
  }

  function handleImportState(parsed: Partial<RoadmapState>) {
    setState(mergeRoadmapState(parsed));
  }

  async function handlePushToCloud() {
    if (!user) return;
    setIsSyncing(true);
    setSyncError(null);
    try {
      await pushStateToCloud(user.id, latestStateRef.current);
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Unable to save to Supabase.'
      );
    } finally {
      setIsSyncing(false);
    }
  }

  async function handlePullFromCloud() {
    if (!user) return;
    await hydrateFromSupabase(user, true);
  }

  async function handleResolveConflictUseCloud() {
    if (!user || !syncConflict) return;
    applyRemoteState(
      user.id,
      syncConflict.remoteState,
      syncConflict.remoteUpdatedAt
    );
  }

  async function handleResolveConflictUseLocal() {
    await handlePushToCloud();
  }

  const showSidebar = state.activeView === 'phases';
  const displayUsername = getDisplayUsername(user);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-ground text-on-surface">
      <TopNav
        theme={state.theme}
        activeView={state.activeView}
        globalStats={globalStats}
        showSidebarToggle={showSidebar}
        username={displayUsername}
        hasSyncConflict={Boolean(syncConflict)}
        onToggleTheme={handleToggleTheme}
        onSelectView={handleSelectView}
        onOpenSidebar={() => setIsSidebarOpen(true)}
        onOpenModal={(mode) => setModalMode(mode)}
        onOpenAccountModal={() => setIsAccountModalOpen(true)}
        onOpenPhaseResources={() =>
          setDrawerTarget({ kind: 'phase-resources', phaseId: activePhase.id })
        }
      />

      <div className="flex-1 flex relative">
        {showSidebar && (
          <PhaseSidebar
            phases={state.phases}
            activePhaseId={state.activePhaseId}
            activeView={state.activeView}
            cutStepsEnabled={state.cutStepsEnabled}
            isOpen={isSidebarOpen}
            onSelectPhase={handleOpenPhase}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        <main className="flex-1 min-w-0 p-lg lg:p-xl">
          {state.activeView === 'graph' && (
            <DiagramView
              phases={state.phases}
              activePhaseId={state.activePhaseId}
              diagramFilter={state.diagramFilter}
              globalStats={globalStats}
              securityVerified={state.securityVerified}
              noAiPassed={state.noAiPassed}
              cutStepsEnabled={state.cutStepsEnabled}
              onChangeFilter={(diagramFilter: DiagramFilter) =>
                setState((prev) => ({ ...prev, diagramFilter }))
              }
              onSwitchSubView={handleSelectView}
              onOpenPhase={handleOpenPhase}
              onCycleItemStatus={handleCycleItemStatus}
              onToggleGate={handleToggleGate}
              onInspectTarget={setDrawerTarget}
            />
          )}

          {state.activeView === 'phases' && (
            <PhasesView
              phase={activePhase}
              hoursLogged={Number(state.hoursLogged[activePhase.id] || 0)}
              noAiPassed={Boolean(state.noAiPassed[activePhase.id])}
              securityVerified={Boolean(state.securityVerified[activePhase.id])}
              transferRecord={state.transferScores[activePhase.id]}
              phaseFilter={state.phaseFilter}
              cutStepsEnabled={state.cutStepsEnabled}
              openNotes={state.openNotes}
              openLabs={state.openLabs}
              onSwitchSubView={handleSelectView}
              onChangeHours={handleChangeHours}
              onChangeFilter={handleChangePhaseFilter}
              onCycleItemStatus={handleCycleItemStatus}
              onToggleLabOpen={handleToggleLabOpen}
              onUpdateLabField={handleUpdateLabField}
              onToggleNoteOpen={handleToggleNoteOpen}
              onUpdateMilestoneNote={handleUpdateMilestoneNote}
              onToggleExplain={handleToggleExplain}
              onToggleEvidence={handleToggleEvidence}
              onToggleGate={handleToggleGate}
              onInspectTarget={setDrawerTarget}
              onOpenLabNotebook={handleOpenLabNotebook}
              onOpenTransferScorer={handleOpenTransferScorer}
              onOpenSecurityThread={() => handleSelectView('security')}
            />
          )}

          {state.activeView === 'aiml' && (
            <AimlView
              aimlStatuses={state.aimlStatuses}
              onChangeStatus={handleChangeAimlStatus}
            />
          )}

          {state.activeView === 'security' && (
            <SecurityView
              phases={state.phases}
              securityVerified={state.securityVerified}
              prChecklist={state.prChecklist}
              securityRulesDone={state.securityRulesDone}
              onToggleSecurity={(phaseId) => handleToggleGate('security', phaseId)}
              onTogglePrItem={handleTogglePrItem}
              onToggleSecurityRule={handleToggleSecurityRule}
              onInspectTarget={setDrawerTarget}
            />
          )}

          {state.activeView === 'portfolio' && (
            <PortfolioView
              portfolioDone={state.portfolioDone}
              cutStepsEnabled={state.cutStepsEnabled}
              readinessDone={state.readinessDone}
              globalStats={globalStats}
              onTogglePortfolio={handleTogglePortfolio}
              onToggleCutStep={handleToggleCutStep}
              onToggleReadiness={handleToggleReadiness}
            />
          )}

          {state.activeView === 'logs' && (
            <LogsView
              phases={state.phases}
              subTab={state.logsSubTab}
              selectedLabKey={state.selectedLabKey}
              selectedScorerPhaseId={state.selectedScorerPhaseId}
              studyLogs={state.studyLogs}
              aiLogs={state.aiLogs}
              gauntlets={state.gauntlets}
              transferScores={state.transferScores}
              noAiPassed={state.noAiPassed}
              next7DaysDone={state.next7DaysDone}
              definitionOfDone={state.definitionOfDone}
              onChangeSubTab={(logsSubTab: LogsSubTab) =>
                setState((prev) => ({ ...prev, logsSubTab }))
              }
              onSelectLabKey={(selectedLabKey) =>
                setState((prev) => ({ ...prev, selectedLabKey }))
              }
              onSelectScorerPhase={(selectedScorerPhaseId) =>
                setState((prev) => ({ ...prev, selectedScorerPhaseId }))
              }
              onAddStudyLog={handleAddStudyLog}
              onDeleteStudyLog={handleDeleteStudyLog}
              onUpdateLabDetails={handleUpdateLabDetails}
              onAddAiLog={handleAddAiLog}
              onDeleteAiLog={handleDeleteAiLog}
              onAddGauntlet={handleAddGauntlet}
              onDeleteGauntlet={handleDeleteGauntlet}
              onSaveTransferScore={handleSaveTransferScore}
              onToggleNext7Days={handleToggleNext7Days}
              onToggleDefinitionOfDone={handleToggleDefinitionOfDone}
            />
          )}
        </main>
      </div>

      <ItemDrawer
        target={drawerTarget}
        phases={state.phases}
        securityVerified={state.securityVerified}
        noAiPassed={state.noAiPassed}
        onClose={() => setDrawerTarget(null)}
        onSetItemStatus={handleSetItemStatus}
        onUpdateMilestoneNote={handleUpdateMilestoneNote}
        onToggleGate={handleToggleGate}
        onSaveResource={handleSaveResource}
        onDeleteResource={handleDeleteResource}
        onOpenLabNotebook={handleOpenLabNotebook}
        onOpenTransferScorer={handleOpenTransferScorer}
        onOpenSecurityThread={() => handleSelectView('security')}
      />

      <JsonModal
        mode={modalMode}
        state={state}
        onClose={() => setModalMode(null)}
        onImport={handleImportState}
      />

      <AccountModal
        isOpen={isAccountModalOpen}
        user={user}
        lastSyncedAt={lastSyncedAt}
        localUpdatedAt={localUpdatedAt}
        isSyncing={isSyncing}
        syncError={syncError}
        syncConflict={syncConflict}
        onClose={() => setIsAccountModalOpen(false)}
        onSyncNow={handlePushToCloud}
        onPullRemote={handlePullFromCloud}
        onResolveConflictUseCloud={handleResolveConflictUseCloud}
        onResolveConflictUseLocal={handleResolveConflictUseLocal}
      />
    </div>
  );
}
