import {
  STORAGE_KEY_CLOCK_MODE,
  STORAGE_KEY_DIARIES,
  STORAGE_KEY_LOGS,
  STORAGE_KEY_NOTEPAD_NEON,
  STORAGE_KEY_TARGET,
  STORAGE_KEY_THEME,
  NOTEPAD_NEON_THEMES,
} from '../constants';
import type { ActivityLog, DiaryEntry } from '../types';

export function loadTheme(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    return saved ? saved === 'dark' : false;
  } catch {
    return false;
  }
}

export function loadLogs(): ActivityLog[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_LOGS);
    if (saved) {
      const parsed: unknown = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed as ActivityLog[];
      }
    }
  } catch {
    // Fallback to empty array so user inputs their own values
  }
  return [];
}

export function loadTarget(): number {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY_TARGET));
    return [4, 8, 12, 16].includes(saved) ? saved : 4;
  } catch {
    return 4;
  }
}

export function loadClockMode(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_CLOCK_MODE);
    return saved ? saved === 'military' : false;
  } catch {
    return false;
  }
}

export function loadDiaries(): Record<string, DiaryEntry> {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_DIARIES);
    if (saved) {
      const parsed: unknown = JSON.parse(saved);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, DiaryEntry>;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return {};
}

export function loadNeonIndex(): number {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY_NOTEPAD_NEON));
    return Number.isInteger(saved) && saved >= 0 && saved < NOTEPAD_NEON_THEMES.length
      ? saved
      : 0;
  } catch {
    return 0;
  }
}
