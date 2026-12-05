export type WorkspaceView =
  | 'graph'
  | 'phases'
  | 'aiml'
  | 'security'
  | 'portfolio'
  | 'logs';

export type LogsSubTab = 'study' | 'labs' | 'ailog' | 'scorer';

export type PhaseFilter = 'all' | 'incomplete' | 'in_progress' | 'completed' | 'noai';

export type DiagramFilter = 'all' | 'active' | 'completed';

export type ItemStatus = 'not_started' | 'in_progress' | 'completed';

export type AiModeVariant = 'indigo' | 'amber' | 'violet' | 'rose' | 'emerald';

export type MilestonePriority = 'CORE' | 'APPLIED' | 'OPTIONAL';

export type ResourceTag = 'Docs' | 'Book' | 'Video' | 'Repo' | 'Lab' | 'Security';

export type AimlFeatureStatus =
  | 'Not Started'
  | 'Baseline Built'
  | 'Beating Baseline'
  | 'Shipped';

export interface ConceptItem {
  id: string;
  title: string;
  status: ItemStatus;
}

export interface LabItem {
  id: string;
  title: string;
  status: ItemStatus;
  question: string;
  prediction: string;
  experiment: string;
  result: string;
  surprised: string;
  threeSentences: string;
}

export interface MilestoneItem {
  id: string;
  title: string;
  priority: MilestonePriority;
  status: ItemStatus;
  note: string;
  cutStep?: number; // 1..6 if trimmable under Section 9 Cut Order
}

export interface ExplainPrompt {
  id: string;
  prompt: string;
  explained: boolean;
}

export interface EvidenceItem {
  id: string;
  title: string;
  done: boolean;
}

export interface ResourceItem {
  id: string;
  title: string;
  url: string;
  tag: ResourceTag;
  targetId: string; // empty string = phase-wide resource
}

export interface SecurityDeliverable {
  title: string;
  practice: string;
  evidence: string;
}

export interface PhaseData {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  duration: string;
  targetHours: number;
  aiMode: string;
  aiModeVariant: AiModeVariant;
  aiModeRules: string;
  outcome: string;
  securityDeliverable: SecurityDeliverable;
  noAiCheck: string;
  concepts: ConceptItem[];
  labs: LabItem[];
  milestones: MilestoneItem[];
  explainPrompts: ExplainPrompt[];
  evidence: EvidenceItem[];
  resources: ResourceItem[];
}

export interface AimlFeatureItem {
  id: string;
  num: string;
  name: string;
  baseline: string;
  measure: string;
  rule: string;
  phase: string;
  status: AimlFeatureStatus;
}

export interface PortfolioDeliverable {
  id: string;
  title: string;
  phase: string;
  proof: string;
  done: boolean;
}

export interface CutOrderStep {
  step: number;
  label: string;
  detail: string;
  weeksSavedMin: number;
  weeksSavedMax: number;
}

export interface StudyLogEntry {
  id: string;
  createdAt: string;
  weekAndHours: string;
  featureShipped: string;
  conceptInOwnWords: string;
  whatFailedAndInvestigation: string;
  wrongPredictions: string;
  aiModeAndVerified: string;
  securityObservation: string;
  unansweredAndNextGoal: string;
  independentRetry: string;
}

export interface AiLogEntry {
  id: string;
  date: string;
  task: string;
  whatAiGotWrong: string;
  whatYouCaughtAndHow: string;
  whatYouChanged: string;
  whatYouLearned: string;
}

export interface ReviewGauntletEntry {
  id: string;
  date: string;
  targetName: string;
  defectsSeeded: number;
  defectsCaught: number;
  notes: string;
}

export interface TransferAssessmentRecord {
  phaseId: string;
  correctness: number; // max 40
  reasoning: number; // max 25
  debugging: number; // max 20
  communication: number; // max 15
  criticalFailure: boolean;
  notes: string;
  updatedAt: string;
}

export type DrawerTarget =
  | {
      kind: 'concept' | 'lab' | 'milestone';
      phaseId: string;
      itemId: string;
    }
  | {
      kind: 'security' | 'noai';
      phaseId: string;
    }
  | {
      kind: 'phase-resources';
      phaseId: string;
    };

export interface RoadmapState {
  theme: 'dark' | 'light';
  activeView: WorkspaceView;
  activePhaseId: string;
  phaseFilter: PhaseFilter;
  diagramFilter: DiagramFilter;
  logsSubTab: LogsSubTab;
  selectedLabKey: { phaseId: string; labId: string } | null;
  selectedScorerPhaseId: string;
  phases: PhaseData[];
  noAiPassed: Record<string, boolean>;
  securityVerified: Record<string, boolean>;
  hoursLogged: Record<string, number>;
  aimlStatuses: Record<string, AimlFeatureStatus>;
  prChecklist: Record<string, boolean>;
  portfolioDone: Record<string, boolean>;
  cutStepsEnabled: Record<number, boolean>;
  studyLogs: StudyLogEntry[];
  aiLogs: AiLogEntry[];
  gauntlets: ReviewGauntletEntry[];
  transferScores: Record<string, TransferAssessmentRecord>;
  next7DaysDone: Record<string, boolean>;
  securityRulesDone: Record<string, boolean>;
  definitionOfDone: Record<string, boolean>;
  readinessDone: Record<string, boolean>;
  openNotes: Record<string, boolean>;
  openLabs: Record<string, boolean>;
}

export interface PhaseStats {
  total: number;
  done: number;
  inProgress: number;
  pct: number;
}

export interface GlobalStats {
  total: number;
  done: number;
  inProgress: number;
  pct: number;
  hours: number;
  weeksEst: number;
  minWeeksTarget: number;
  maxWeeksTarget: number;
}
