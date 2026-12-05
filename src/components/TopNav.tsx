import {
  Cloud,
  FileJson,
  FileUp,
  Link2,
  Menu,
  Moon,
  Radar,
  Sun,
} from 'lucide-react';
import type { GlobalStats, WorkspaceView } from '../types/roadmap';

interface TopNavProps {
  theme: 'dark' | 'light';
  activeView: WorkspaceView;
  globalStats: GlobalStats;
  showSidebarToggle: boolean;
  username?: string | null;
  hasSyncConflict?: boolean;
  onToggleTheme: () => void;
  onSelectView: (view: WorkspaceView) => void;
  onOpenSidebar: () => void;
  onOpenModal: (mode: 'export' | 'import') => void;
  onOpenAccountModal: () => void;
  onOpenPhaseResources: () => void;
}

const VIEW_TABS: { id: WorkspaceView; label: string }[] = [
  { id: 'graph', label: 'Roadmap Graph' },
  { id: 'phases', label: 'Phase Detail' },
  { id: 'aiml', label: 'AI & ML Features' },
  { id: 'security', label: 'Security Thread' },
  { id: 'portfolio', label: 'Portfolio & Cut Order' },
  { id: 'logs', label: 'Logs & Rubrics' },
];

export function TopNav({
  theme,
  activeView,
  globalStats,
  showSidebarToggle,
  username,
  hasSyncConflict,
  onToggleTheme,
  onSelectView,
  onOpenSidebar,
  onOpenModal,
  onOpenAccountModal,
  onOpenPhaseResources,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-zinc-border">
      <div className="px-lg lg:px-xl py-sm flex flex-wrap items-center justify-between gap-md">
        {/* Left: Mobile Sidebar Toggle + Brand Title & Version */}
        <div className="flex items-center gap-md min-w-0">
          {showSidebarToggle && (
            <button
              type="button"
              onClick={onOpenSidebar}
              aria-label="Open phases navigation"
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container text-on-surface-variant border border-zinc-border hover:text-on-surface hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 cursor-pointer"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          <div className="flex items-center gap-sm min-w-0">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-primary-tint border border-primary-border text-primary shrink-0">
              <Radar className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="flex flex-wrap items-center gap-sm min-w-0">
              <h1 className="font-headline text-title-md text-on-surface truncate">
                Backend/Full-Stack SWE Roadmap v8: Built Around Sentinel
              </h1>
              <span className="inline-flex items-center px-sm py-xs rounded-sm bg-surface-container border border-zinc-border font-mono text-mono-xs text-on-surface-variant shrink-0">
                v8 • Sentinel • Python + TS + AWS
              </span>
            </div>
          </div>
        </div>

        {/* Center: Quick-Switch Workspace Tabs */}
        <nav
          aria-label="Workspace sections"
          className="order-3 lg:order-2 w-full lg:w-auto overflow-x-auto"
        >
          <div
            role="tablist"
            aria-label="Workspace views"
            className="inline-flex items-center gap-xs p-xs rounded-md bg-zinc-ground border border-zinc-border"
          >
            {VIEW_TABS.map((tab) => {
              const active = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onSelectView(tab.id)}
                  className={`px-md py-xs rounded font-label text-label-sm border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-surface-container-high text-on-surface border-zinc-border'
                      : 'text-on-surface-variant border-transparent hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Right: Theme Toggle + Export / Import JSON + Link Resource */}
        <div className="order-2 lg:order-3 flex items-center gap-sm shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle light or dark mode"
            title="Toggle Light / Dark Mode"
            className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container text-on-surface-variant border border-zinc-border hover:text-on-surface hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('export')}
            className="hidden sm:inline-flex items-center gap-xs px-md py-xs rounded bg-surface-container text-on-surface font-label text-label-sm border border-zinc-border hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileJson className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('import')}
            className="hidden sm:inline-flex items-center gap-xs px-md py-xs rounded bg-surface-container text-on-surface font-label text-label-sm border border-zinc-border hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Import JSON</span>
          </button>

          <button
            type="button"
            onClick={onOpenAccountModal}
            className={`inline-flex items-center gap-xs px-md py-xs rounded font-label text-label-sm border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              hasSyncConflict
                ? 'bg-amber-tint text-amber border-amber-border'
                : username
                ? 'bg-secondary-tint text-secondary border-secondary-border'
                : 'bg-surface-container text-on-surface border-zinc-border hover:bg-surface-container-high'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="max-w-[140px] truncate">
              {hasSyncConflict
                ? 'Sync Choice Needed'
                : username
                ? `@${username}`
                : 'Local • Sign In'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenPhaseResources}
            className="inline-flex items-center gap-xs px-md py-xs rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>+ Link Resource</span>
          </button>
        </div>
      </div>

      {/* Global Progress Strip */}
      <div className="px-lg lg:px-xl py-xs bg-zinc-ground border-t border-zinc-border flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-md flex-1 min-w-[240px]">
          <span className="font-mono text-mono-xs text-on-surface-variant uppercase tracking-wider shrink-0">
            Overall Progress
          </span>
          <div className="flex-1 max-w-[28rem] h-1.5 rounded-full bg-surface-container-high overflow-hidden">
            <div
              className="h-full rounded-full bg-secondary transition-all duration-200"
              style={{ width: `${globalStats.pct}%` }}
            />
          </div>
          <span className="font-mono text-mono-xs text-secondary tabular-nums shrink-0">
            {globalStats.pct}%
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-md font-mono text-mono-xs text-on-surface-variant tabular-nums">
          <span>
            {globalStats.done} / {globalStats.total} done
          </span>
          {globalStats.inProgress > 0 && (
            <>
              <span aria-hidden="true" className="text-outline">
                ·
              </span>
              <span className="text-amber">{globalStats.inProgress} in progress</span>
            </>
          )}
          <span aria-hidden="true" className="text-outline">
            ·
          </span>
          <span>
            {globalStats.hours} / 450–915 hrs (~{globalStats.weeksEst} /{' '}
            {globalStats.minWeeksTarget}–{globalStats.maxWeeksTarget} wks)
          </span>
          <button
            type="button"
            onClick={() => onSelectView('portfolio')}
            className="px-sm py-0.5 rounded-sm bg-surface-container border border-zinc-border text-amber hover:border-amber-border transition-colors cursor-pointer"
          >
            38–50 wks w/ Cut Order
          </button>
        </div>
      </div>
    </header>
  );
}
