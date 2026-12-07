import { useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase as supabaseClient } from '../lib/supabase';
import type { ActivityLog, DiaryEntry, SetState, ToastState } from '../types';

interface CloudSyncArgs {
  user: User | null;
  logs: ActivityLog[];
  setLogs: SetState<ActivityLog[]>;
  diaries: Record<string, DiaryEntry>;
  setDiaries: SetState<Record<string, DiaryEntry>>;
  setToast: SetState<ToastState | null>;
}

/** Loads the signed-in user's data from Supabase, then keeps logs & diaries mirrored to the cloud. */
export function useCloudSync({ user, logs, setLogs, diaries, setDiaries, setToast }: CloudSyncArgs): boolean {
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const skipNextCloudSyncRef = useRef<boolean>(false);
  const supabase = supabaseClient; // local const so null-checks narrow inside the async closures

  useEffect(() => {
    if (!supabase || !user) return;
    let cancelled = false;

    const loadCloudData = async () => {
      setIsSyncing(true);
      skipNextCloudSyncRef.current = true;
      try {
        const [{ data: cloudLogs, error: logsErr }, { data: cloudDiaries, error: diariesErr }] =
          await Promise.all([
            supabase
              .from('activity_logs')
              .select('id, category, title, logged_at')
              .eq('user_id', user.id)
              .order('logged_at', { ascending: true }),
            supabase
              .from('daily_diaries')
              .select('date_key, content, updated_at')
              .eq('user_id', user.id),
          ]);

        if (cancelled) return;
        if (logsErr) throw logsErr;
        if (diariesErr) throw diariesErr;

        if (cloudLogs && cloudLogs.length > 0) {
          setLogs(cloudLogs as ActivityLog[]);
        } else if (logs.length > 0) {
          const rowsToSeed = logs.map((item) => ({
            id: item.id,
            user_id: user.id,
            category: item.category,
            title: item.title,
            logged_at: item.logged_at,
          }));
          await supabase.from('activity_logs').upsert(rowsToSeed, { onConflict: 'user_id,id' });
        }

        if (cloudDiaries && cloudDiaries.length > 0) {
          const diaryMap: Record<string, DiaryEntry> = {};
          cloudDiaries.forEach((row) => {
            if (row.date_key && typeof row.content === 'string') {
              diaryMap[row.date_key] = {
                content: row.content,
                updatedAt: row.updated_at || new Date().toISOString(),
              };
            }
          });
          setDiaries(diaryMap);
        }
      } catch (err) {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : 'Cloud sync error';
          setToast({ message: `Sync warning: ${msg}`, deletedEntry: null });
        }
      } finally {
        if (!cancelled) {
          setIsSyncing(false);
          window.setTimeout(() => {
            skipNextCloudSyncRef.current = false;
          }, 150);
        }
      }
    };

    loadCloudData();
    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    if (!supabase || !user || skipNextCloudSyncRef.current) return;
    let cancelled = false;

    const syncLogsToCloud = async () => {
      setIsSyncing(true);
      try {
        if (logs.length === 0) {
          const { error } = await supabase
            .from('activity_logs')
            .delete()
            .eq('user_id', user.id);
          if (error) throw error;
          return;
        }

        const payload = logs.map((item) => ({
          id: item.id,
          user_id: user.id,
          category: item.category,
          title: item.title,
          logged_at: item.logged_at,
        }));

        const { error: upsertErr } = await supabase
          .from('activity_logs')
          .upsert(payload, { onConflict: 'user_id,id' });
        if (upsertErr) throw upsertErr;

        const { data: existingRows, error: fetchErr } = await supabase
          .from('activity_logs')
          .select('id')
          .eq('user_id', user.id);
        if (fetchErr) throw fetchErr;

        const currentIds = new Set(logs.map((l) => l.id));
        const staleIds = (existingRows || [])
          .map((r) => r.id)
          .filter((id) => !currentIds.has(id));

        if (staleIds.length > 0 && !cancelled) {
          await supabase
            .from('activity_logs')
            .delete()
            .eq('user_id', user.id)
            .in('id', staleIds);
        }
      } catch {
        // Keep local state safe if offline
      } finally {
        if (!cancelled) setIsSyncing(false);
      }
    };

    syncLogsToCloud();
    return () => {
      cancelled = true;
    };
  }, [logs, user]);

  useEffect(() => {
    if (!supabase || !user || skipNextCloudSyncRef.current) return;
    let cancelled = false;

    const syncDiariesToCloud = async () => {
      setIsSyncing(true);
      try {
        const entries = Object.entries(diaries).filter(
          ([, entry]) => entry && typeof entry.content === 'string' && entry.content.trim().length > 0
        );

        if (entries.length > 0) {
          const rows = entries.map(([dateKey, entry]) => ({
            user_id: user.id,
            date_key: dateKey,
            content: entry.content,
            updated_at: entry.updatedAt || new Date().toISOString(),
          }));
          const { error } = await supabase
            .from('daily_diaries')
            .upsert(rows, { onConflict: 'user_id,date_key' });
          if (error) throw error;
        }

        const { data: remoteRows } = await supabase
          .from('daily_diaries')
          .select('date_key')
          .eq('user_id', user.id);

        const activeKeys = new Set(entries.map(([k]) => k));
        const removedKeys = (remoteRows || [])
          .map((r) => r.date_key)
          .filter((k) => !activeKeys.has(k));

        if (removedKeys.length > 0 && !cancelled) {
          await supabase
            .from('daily_diaries')
            .delete()
            .eq('user_id', user.id)
            .in('date_key', removedKeys);
        }
      } catch {
        // Keep local diaries intact if offline
      } finally {
        if (!cancelled) setIsSyncing(false);
      }
    };

    syncDiariesToCloud();
    return () => {
      cancelled = true;
    };
  }, [diaries, user]);

  return isSyncing;
}
