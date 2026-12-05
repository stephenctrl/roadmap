import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import type { RoadmapState } from '../types/roadmap';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '';

const USERNAME_EMAIL_SUFFIX = '.sentinel@example.com';
const USERNAME_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9._-]{1,28}[a-zA-Z0-9])?$/;

function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSupabaseConfigured(): boolean {
  return isValidHttpUrl(supabaseUrl) && supabaseAnonKey.length > 0;
}

export function validateUsername(raw: string): string | null {
  const trimmed = raw.trim();
  if (trimmed.length < 3 || trimmed.length > 30) {
    return 'Username must be between 3 and 30 characters.';
  }
  if (trimmed.includes('..') || !USERNAME_PATTERN.test(trimmed)) {
    return 'Use letters, numbers, underscores (_), hyphens (-), or single dots (.), starting and ending with a letter or number.';
  }
  return null;
}

export function usernameToAuthEmail(username: string): string {
  const normalized = username.trim().toLowerCase();
  return `${normalized}${USERNAME_EMAIL_SUFFIX}`;
}

export function getDisplayUsername(user: User | null): string | null {
  if (!user) return null;
  const metaUsername =
    typeof user.user_metadata?.username === 'string'
      ? user.user_metadata.username.trim()
      : '';
  if (metaUsername) return metaUsername;

  const email = user.email ?? '';
  if (email.endsWith(USERNAME_EMAIL_SUFFIX)) {
    return email.slice(0, -USERNAME_EMAIL_SUFFIX.length);
  }
  return email || null;
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return cachedClient;
}

const ROADMAP_TABLE = 'roadmap_states';
const PROFILES_TABLE = 'profiles';
const SCHEMA_VERSION = 3;

export async function upsertUserProfile(
  userId: string,
  username: string
): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;

  const cleanUsername = username.trim();
  if (!cleanUsername) return;

  await client.from(PROFILES_TABLE).upsert(
    {
      user_id: userId,
      username: cleanUsername,
      username_lower: cleanUsername.toLowerCase(),
    },
    { onConflict: 'user_id' }
  );
}

export async function fetchRemoteRoadmapState(
  userId: string
): Promise<{ state: Partial<RoadmapState>; updatedAt: string } | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data, error } = await client
    .from(ROADMAP_TABLE)
    .select('state, updated_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    throw new Error('Could not load saved roadmap progress from Supabase.');
  }

  if (!data || !data.state || typeof data.state !== 'object') {
    return null;
  }

  return {
    state: data.state as Partial<RoadmapState>,
    updatedAt: typeof data.updated_at === 'string' ? data.updated_at : '',
  };
}

export async function upsertRemoteRoadmapState(
  userId: string,
  state: RoadmapState
): Promise<string> {
  const client = getSupabaseClient();
  if (!client) return new Date().toISOString();

  const { data, error } = await client
    .from(ROADMAP_TABLE)
    .upsert(
      {
        user_id: userId,
        state,
        schema_version: SCHEMA_VERSION,
      },
      { onConflict: 'user_id' }
    )
    .select('updated_at')
    .single();

  if (error) {
    throw new Error('Could not save roadmap progress to Supabase.');
  }

  return typeof data?.updated_at === 'string'
    ? data.updated_at
    : new Date().toISOString();
}
