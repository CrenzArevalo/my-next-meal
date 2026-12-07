import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

// Safely read Vite environment variables in Vite and sandboxed runtimes.
const getViteEnv = (key: string): string => {
  try {
    const env = (import.meta as unknown as { env?: Record<string, unknown> }).env;
    return String(env?.[key] || '').trim();
  } catch {
    return '';
  }
};

const SUPABASE_URL = getViteEnv('VITE_SUPABASE_URL');
const SUPABASE_ANON_KEY = getViteEnv('VITE_SUPABASE_ANON_KEY');

type SupabaseClientInstance = ReturnType<typeof createClient<Database>>;

const globalForSupabase = globalThis as unknown as {
  __nekologSupabase?: SupabaseClientInstance;
};

// Keep the same persisted-session settings and shared client instance as the original App.tsx.
export const supabase: SupabaseClientInstance | null =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? (globalForSupabase.__nekologSupabase ??= createClient<Database>(
        SUPABASE_URL,
        SUPABASE_ANON_KEY,
        {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
          },
        }
      ))
    : null;

// Remove stale local meal/diary caches so cloud data remains the source of truth.
export function purgeDeviceLogCache(): void {
  try {
    [
      'nekolog_activity_logs_v1',
      'nekolog_activity_logs_v2',
      'nekolog_daily_diaries_v1',
    ].forEach((key) => localStorage.removeItem(key));
  } catch {
    // Ignore storage errors.
  }
}
