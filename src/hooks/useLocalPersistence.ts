import { useEffect } from 'react';
import {
  STORAGE_KEY_CLOCK_MODE,
  STORAGE_KEY_DIARIES,
  STORAGE_KEY_LOGS,
  STORAGE_KEY_NOTEPAD_NEON,
  STORAGE_KEY_TARGET,
  STORAGE_KEY_THEME,
} from '../constants';
import type { ActivityLog, DiaryEntry } from '../types';

interface PersistedState {
  isDark: boolean;
  logs: ActivityLog[];
  targetHours: number;
  isMilitaryTime: boolean;
  diaries: Record<string, DiaryEntry>;
  neonIndex: number;
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

/** Writes app state to localStorage (the matching readers live in lib/storage.ts). */
export function useLocalPersistence({
  isDark,
  logs,
  targetHours,
  isMilitaryTime,
  diaries,
  neonIndex,
}: PersistedState) {
  useEffect(() => save(STORAGE_KEY_THEME, isDark ? 'dark' : 'light'), [isDark]);
  useEffect(() => save(STORAGE_KEY_LOGS, JSON.stringify(logs)), [logs]);
  useEffect(() => save(STORAGE_KEY_TARGET, String(targetHours)), [targetHours]);
  useEffect(
    () => save(STORAGE_KEY_CLOCK_MODE, isMilitaryTime ? 'military' : 'standard'),
    [isMilitaryTime]
  );
  useEffect(() => save(STORAGE_KEY_DIARIES, JSON.stringify(diaries)), [diaries]);
  useEffect(() => save(STORAGE_KEY_NOTEPAD_NEON, String(neonIndex)), [neonIndex]);
}
