import { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  AlertTriangle,
  Cloud,
  Eye,
  EyeOff,
  HardDrive,
  LogOut,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import {
  getDisplayUsername,
  getSupabaseClient,
  isSupabaseConfigured,
  upsertUserProfile,
  usernameToAuthEmail,
  validateUsername,
} from '../lib/supabase';
import type { RoadmapState } from '../types/roadmap';

export interface SyncConflict {
  remoteState: Partial<RoadmapState>;
  remoteUpdatedAt: string;
}

interface AccountModalProps {
  isOpen: boolean;
  user: User | null;
  lastSyncedAt: string | null;
  localUpdatedAt: string | null;
  isSyncing: boolean;
  syncError: string | null;
  syncConflict: SyncConflict | null;
  onClose: () => void;
  onSyncNow: () => Promise<void>;
  onPullRemote: () => Promise<void>;
  onResolveConflictUseCloud: () => Promise<void>;
  onResolveConflictUseLocal: () => Promise<void>;
}

export function AccountModal({
  isOpen,
  user,
  lastSyncedAt,
  localUpdatedAt,
  isSyncing,
  syncError,
  syncConflict,
  onClose,
  onSyncNow,
  onPullRemote,
  onResolveConflictUseCloud,
  onResolveConflictUseLocal,
}: AccountModalProps) {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showSetupSteps, setShowSetupSteps] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  if (!isOpen) return null;

  const configured = isSupabaseConfigured();
  const displayUsername = getDisplayUsername(user);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const cleanUsername = username.trim();
    const usernameError = validateUsername(cleanUsername);
    if (usernameError) {
      setFeedback({ text: usernameError, isError: true });
      return;
    }

    if (password.length < 8) {
      setFeedback({
        text: 'Password must be at least 8 characters.',
        isError: true,
      });
      return;
    }

    if (authMode === 'signup' && password !== confirmPassword) {
      setFeedback({
        text: 'Passwords do not match.',
        isError: true,
      });
      return;
    }

    const client = getSupabaseClient();
    if (!client) {
      setShowSetupSteps(true);
      setFeedback({
        text: 'Supabase is not connected in this environment yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel or .env.local to activate cloud accounts.',
        isError: true,
      });
      return;
    }

    const authEmail = usernameToAuthEmail(cleanUsername);
    setSubmitting(true);
    setFeedback(null);

    try {
      if (authMode === 'signup') {
        const { data, error } = await client.auth.signUp({
          email: authEmail,
          password,
          options: {
            data: {
              username: cleanUsername,
            },
          },
        });
        if (error) {
          if (error.message.toLowerCase().includes('already registered')) {
            throw new Error(
              'That username is already taken. Sign in or pick another username.'
            );
          }
          throw error;
        }
        if (data.session && data.user) {
          await upsertUserProfile(data.user.id, cleanUsername).catch(() => {});
          setPassword('');
          setConfirmPassword('');
          onClose();
        } else {
          setFeedback({
            text: "Account created, but email confirmation is enabled on your Supabase project. Turn OFF 'Confirm email' in Supabase Dashboard → Authentication → Providers → Email so username + password accounts sign in immediately.",
            isError: true,
          });
        }
      } else {
        const { data, error } = await client.auth.signInWithPassword({
          email: authEmail,
          password,
        });
        if (error) {
          if (error.message.toLowerCase().includes('invalid login')) {
            throw new Error('Incorrect username or password.');
          }
          throw error;
        }
        if (data.user) {
          await upsertUserProfile(
            data.user.id,
            getDisplayUsername(data.user) ?? cleanUsername
          ).catch(() => {});
        }
        setPassword('');
        setConfirmPassword('');
        onClose();
      }
    } catch (err) {
      setFeedback({
        text: err instanceof Error ? err.message : 'Authentication failed.',
        isError: true,
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignOut() {
    const client = getSupabaseClient();
    if (!client) return;
    setSubmitting(true);
    try {
      await client.auth.signOut();
      setFeedback(null);
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-lg bg-zinc-ground-overlay">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-modal-title"
        className="w-full max-w-[32rem] max-h-[90vh] rounded-md bg-surface border border-zinc-border overflow-hidden flex flex-col"
      >
        <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center justify-between shrink-0">
          <div className="flex items-center gap-sm">
            <Cloud className="w-4 h-4 text-primary" aria-hidden="true" />
            <h2
              id="account-modal-title"
              className="font-headline text-headline-md text-on-surface"
            >
              Local + Account Cloud Sync
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </header>

        <div className="p-xl flex flex-col gap-md overflow-y-auto">
          {/* Always-on local storage status */}
          <div className="rounded bg-zinc-ground border border-zinc-border px-md py-sm flex items-center justify-between gap-sm">
            <div className="flex items-center gap-xs text-on-surface">
              <HardDrive className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-xs">
                Browser Local Storage: Active
              </span>
            </div>
            {localUpdatedAt && (
              <span className="font-mono text-mono-xs text-on-surface-variant">
                Saved {new Date(localUpdatedAt).toLocaleTimeString()}
              </span>
            )}
          </div>

          {!configured && (
            <div className="rounded border border-amber-border bg-amber-tint-soft px-md py-sm flex flex-col gap-sm">
              <div className="flex items-center justify-between gap-sm">
                <span className="font-mono text-mono-xs text-amber">
                  Cloud Sync Offline (Supabase env vars not set)
                </span>
                <button
                  type="button"
                  onClick={() => setShowSetupSteps((prev) => !prev)}
                  className="font-mono text-mono-xs text-on-surface underline hover:text-primary cursor-pointer shrink-0"
                >
                  {showSetupSteps ? 'Hide Setup' : 'Setup Steps'}
                </button>
              </div>
              {showSetupSteps && (
                <ol className="flex flex-col gap-xs font-body text-body-sm text-on-surface pt-xs border-t border-amber-border">
                  <li className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border">
                    <span className="font-mono text-mono-xs text-primary mr-xs">01.</span>
                    Run{' '}
                    <span className="font-mono text-mono-xs text-secondary">
                      supabase/schema.sql
                    </span>{' '}
                    in Supabase SQL Editor to create{' '}
                    <span className="font-mono text-mono-xs">profiles</span>,{' '}
                    <span className="font-mono text-mono-xs">roadmap_states</span>, and RLS policies.
                  </li>
                  <li className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border">
                    <span className="font-mono text-mono-xs text-primary mr-xs">02.</span>
                    In Supabase Dashboard →{' '}
                    <span className="font-mono text-mono-xs">
                      Authentication → Providers → Email
                    </span>
                    , turn <span className="font-mono text-mono-xs text-secondary">OFF</span>{' '}
                    &ldquo;Confirm email&rdquo;.
                  </li>
                  <li className="px-sm py-xs rounded bg-zinc-ground border border-zinc-border">
                    <span className="font-mono text-mono-xs text-primary mr-xs">03.</span>
                    Add{' '}
                    <span className="font-mono text-mono-xs text-secondary">
                      VITE_SUPABASE_URL
                    </span>{' '}
                    and{' '}
                    <span className="font-mono text-mono-xs text-secondary">
                      VITE_SUPABASE_ANON_KEY
                    </span>{' '}
                    in Vercel Environment Variables (or local{' '}
                    <span className="font-mono text-mono-xs">.env.local</span>), then redeploy.
                  </li>
                </ol>
              )}
            </div>
          )}

          {user ? (
            <div className="flex flex-col gap-md">
              <div className="rounded bg-zinc-ground border border-zinc-border p-md flex items-center justify-between gap-md">
                <div className="min-w-0">
                  <span className="font-mono text-mono-xs text-on-surface-variant uppercase block">
                    Signed In Account
                  </span>
                  <span className="font-label text-label-lg text-on-surface truncate block">
                    @{displayUsername ?? 'account'}
                  </span>
                </div>
                <span className="inline-flex items-center gap-xs px-sm py-0.5 rounded-sm bg-secondary-tint border border-secondary-border font-mono text-mono-xs text-secondary shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>RLS Protected</span>
                </span>
              </div>

              {syncConflict ? (
                <div className="rounded border border-amber-border bg-amber-tint p-md flex flex-col gap-sm">
                  <div className="flex items-start gap-sm">
                    <AlertTriangle
                      className="w-4 h-4 text-amber shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-lg text-on-surface">
                        Choose which progress to keep
                      </span>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        This browser has unsynced local progress and your cloud account also has saved progress
                        {syncConflict.remoteUpdatedAt
                          ? ` (updated ${new Date(syncConflict.remoteUpdatedAt).toLocaleString()})`
                          : ''}
                        . Pick which copy should win before automatic sync resumes:
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-sm pt-xs">
                    <button
                      type="button"
                      disabled={isSyncing}
                      onClick={() => void onResolveConflictUseLocal()}
                      className="inline-flex items-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 disabled:opacity-50 cursor-pointer"
                    >
                      <span>Keep Local &amp; Upload to Cloud</span>
                    </button>
                    <button
                      type="button"
                      disabled={isSyncing}
                      onClick={() => void onResolveConflictUseCloud()}
                      className="inline-flex items-center gap-xs px-md py-sm rounded bg-surface-container text-on-surface font-label text-label-sm border border-zinc-border hover:bg-surface-container-high disabled:opacity-50 cursor-pointer"
                    >
                      <span>Load Cloud Progress</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {lastSyncedAt && (
                    <p className="font-mono text-mono-xs text-on-surface-variant">
                      Last cloud sync: {new Date(lastSyncedAt).toLocaleString()}
                    </p>
                  )}

                  {syncError && (
                    <p className="font-mono text-mono-xs text-error">{syncError}</p>
                  )}

                  <div className="flex flex-wrap items-center gap-sm pt-xs">
                    <button
                      type="button"
                      disabled={isSyncing}
                      onClick={() => void onSyncNow()}
                      className="inline-flex items-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 disabled:opacity-50 cursor-pointer"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isSyncing ? 'Syncing...' : 'Push Local to Cloud'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={isSyncing}
                      onClick={() => void onPullRemote()}
                      className="inline-flex items-center gap-xs px-md py-sm rounded bg-surface-container text-on-surface font-label text-label-sm border border-zinc-border hover:bg-surface-container-high disabled:opacity-50 cursor-pointer"
                    >
                      <span>Load From Cloud</span>
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => void handleSignOut()}
                      className="ml-auto inline-flex items-center gap-xs px-md py-sm rounded bg-error-tint-soft text-error font-label text-label-sm border border-error-border hover:bg-error-tint disabled:opacity-50 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </div>

                  <p className="font-body text-body-sm text-on-surface-variant">
                    Every edit saves locally first and automatically syncs to your cloud account. Signing out keeps your local browser copy intact.
                  </p>
                </>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-md">
              <div className="inline-flex items-center gap-xs p-xs rounded bg-zinc-ground border border-zinc-border self-start">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setFeedback(null);
                  }}
                  className={`px-sm py-xs rounded font-mono text-mono-xs cursor-pointer ${
                    authMode === 'signin'
                      ? 'bg-surface-container-high text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signup');
                    setFeedback(null);
                  }}
                  className={`px-sm py-xs rounded font-mono text-mono-xs cursor-pointer ${
                    authMode === 'signup'
                      ? 'bg-surface-container-high text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="account-username"
                  className="font-mono text-mono-xs text-on-surface-variant uppercase"
                >
                  Username
                </label>
                <input
                  id="account-username"
                  type="text"
                  required
                  minLength={3}
                  maxLength={30}
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. alex_sentinel"
                  className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
                />
                {authMode === 'signup' && (
                  <span className="font-body text-body-sm text-on-surface-variant">
                    3–30 chars: letters, numbers, _, -, or .
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="account-password"
                  className="font-mono text-mono-xs text-on-surface-variant uppercase"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="account-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete={
                      authMode === 'signup' ? 'new-password' : 'current-password'
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-md py-sm pr-10 rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {authMode === 'signup' && (
                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="account-confirm-password"
                    className="font-mono text-mono-xs text-on-surface-variant uppercase"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="account-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full px-md py-sm rounded bg-zinc-ground border border-zinc-border font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              )}

              {feedback && (
                <p
                  className={`font-mono text-mono-xs ${
                    feedback.isError ? 'text-error' : 'text-secondary'
                  }`}
                >
                  {feedback.text}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                {authMode === 'signup' ? (
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <UserCheck className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {submitting
                    ? 'Working...'
                    : authMode === 'signup'
                    ? 'Create Account & Sync Local Progress'
                    : 'Sign In & Sync Progress'}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
