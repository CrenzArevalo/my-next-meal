import { useEffect, useMemo, useRef, useState } from 'react';
import type React from 'react';
import type { User } from '@supabase/supabase-js';
import {
  STORAGE_KEY_THEME,
  STORAGE_KEY_TARGET,
  STORAGE_KEY_CLOCK_MODE,
  STORAGE_KEY_NOTEPAD_NEON,
  NOTEPAD_NEON_THEMES,
  getCategoryMeta,
} from '../constants';
import {
  toLocalDateKey,
  formatClockTime,
  getElapsedParts,
  formatManilaDigitalClock,
  getManilaDiaryDateKey,
  formatDiaryDateHeading,
  formatGapDuration,
} from '../lib/dateUtils';
import { purgeDeviceLogCache, supabase } from '../lib/supabase';
import type {
  CategoryId,
  ActivityLog,
  EnrichedLog,
  CalendarDayCell,
  ToastState,
  DiaryEntry,
  AuthModalState,
} from '../types';

export function useAppController() {

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_THEME);
      return saved ? saved === 'dark' : false;
    } catch {
      return false;
    }
  });

  // Always start empty and clear stale device cache so Supabase is the source of truth
  const [logs, setLogs] = useState<ActivityLog[]>(() => {
    purgeDeviceLogCache();
    return [];
  });

  const [targetHours, setTargetHours] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY_TARGET));
      return [4, 8, 12, 16].includes(saved) ? saved : 4;
    } catch {
      return 4;
    }
  });

  const [isMilitaryTime, setIsMilitaryTime] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CLOCK_MODE);
      return saved ? saved === 'military' : false;
    } catch {
      return false;
    }
  });

  const [diaries, setDiaries] = useState<Record<string, DiaryEntry>>({});
  const [isNotepadOpen, setIsNotepadOpen] = useState<boolean>(false);
  const [notepadTab, setNotepadTab] = useState<'today' | 'archive'>('today');
  const [neonIndex, setNeonIndex] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY_NOTEPAD_NEON));
      return Number.isInteger(saved) && saved >= 0 && saved < NOTEPAD_NEON_THEMES.length
        ? saved
        : 0;
    } catch {
      return 0;
    }
  });

  const activeNeon = NOTEPAD_NEON_THEMES[neonIndex] || NOTEPAD_NEON_THEMES[0];
  const [now, setNow] = useState<Date>(() => new Date());

  // 1-Tap Quick Log state
  const [activeQuickCat, setActiveQuickCat] = useState<CategoryId | null>(null);
  const [quickTitle, setQuickTitle] = useState<string>('');
  const [quickOffsetMins, setQuickOffsetMins] = useState<number>(0);

  // Calendar & Day-Detail Drawer state
  const [viewMonthDate, setViewMonthDate] = useState<Date>(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [drawerCategory, setDrawerCategory] = useState<CategoryId>('breakfast');
  const [drawerTitle, setDrawerTitle] = useState<string>('');
  const [drawerTimeStr, setDrawerTimeStr] = useState<string>('12:30');

  // Toast & Supabase Auth state
  const [toast, setToast] = useState<ToastState | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [authModal, setAuthModal] = useState<AuthModalState>({ open: false, mode: 'signin' });
  const [authEmail, setAuthEmail] = useState<string>('');
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Extract readable error message from Supabase PostgrestError or Error
  const formatSupabaseError = (err: unknown, fallback: string): string => {
    if (err && typeof err === 'object') {
      const e = err as { message?: string; details?: string; code?: string };
      const parts = [e.message, e.details].filter(Boolean);
      if (parts.length > 0) return parts.join(' — ');
    }
    return err instanceof Error ? err.message : fallback;
  };

  // Generate RFC-4122 UUID so `id` works whether Supabase column is `uuid` or `text`
  const generateLogId = (): string => {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  // Live 1-second clock & elapsed timer tick
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Persist UI-only preferences (theme, target hours, clock format, neon color)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_THEME, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TARGET, String(targetHours));
    } catch {
      // Ignore storage errors
    }
  }, [targetHours]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CLOCK_MODE, isMilitaryTime ? 'military' : '12h');
    } catch {
      // Ignore storage errors
    }
  }, [isMilitaryTime]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTEPAD_NEON, String(neonIndex));
    } catch {
      // Ignore storage errors
    }
  }, [neonIndex]);

  // Auto-dismiss toast notifications
  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  // Listen for Supabase Auth session changes
  useEffect(() => {
    if (!supabase) return;
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const currentUser = data.session?.user ?? null;
      setUser(currentUser);
      if (!currentUser) {
        setAuthModal({ open: true, mode: 'signin' });
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        setAuthModal((prev) => ({ ...prev, open: false }));
      } else if (event === 'SIGNED_OUT') {
        purgeDeviceLogCache();
        setLogs([]);
        setDiaries({});
        setAuthModal({ open: true, mode: 'signin' });
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  // Guard helper: prompt Supabase Cloud Sync before allowing any data changes
  const requireCloudSync = (): boolean => {
    if (supabase && !user) {
      setAuthError(null);
      setAuthModal({ open: true, mode: 'signin' });
      setToast({
        message: 'Sign in to Cloud Sync first before logging or editing!',
        deletedEntry: null,
      });
      return false;
    }
    return true;
  };

  // Load user's logs & diaries strictly from Supabase upon sign-in
useEffect(() => {
  // Capture the checked values for the async function.
  const client = supabase;
  const currentUser = user;

  if (!client || !currentUser) return;

  let cancelled = false;

  const loadCloudData = async () => {
    setIsSyncing(true);

    try {
      const [
        { data: cloudLogs, error: logsErr },
        { data: cloudDiaries, error: diariesErr },
      ] = await Promise.all([
        client
          .from('activity_logs')
          .select('id, category, title, logged_at')
          .eq('user_id', currentUser.id)
          .order('logged_at', { ascending: true }),

        client
          .from('daily_diaries')
          .select('date_key, content, updated_at')
          .eq('user_id', currentUser.id),
      ]);

        if (cancelled) return;
        if (logsErr) throw logsErr;
        if (diariesErr) throw diariesErr;

        setLogs((cloudLogs as ActivityLog[]) || []);

        const diaryMap: Record<string, DiaryEntry> = {};
        (cloudDiaries || []).forEach((row) => {
          if (row.date_key && typeof row.content === 'string') {
            diaryMap[row.date_key] = {
              content: row.content,
              updatedAt: row.updated_at || new Date().toISOString(),
            };
          }
        });
        setDiaries(diaryMap);
      } catch (err) {
        if (!cancelled) {
          const msg = formatSupabaseError(err, 'Cloud load error');
          setToast({ message: `Cloud load error: ${msg}`, deletedEntry: null });
        }
      } finally {
        if (!cancelled) {
          setIsSyncing(false);
        }
      }
    };

    loadCloudData();
    return () => {
      cancelled = true;
    };
  }, [user]);

  // Direct Supabase persistence helpers (never triggered by sign-out or refresh)
  const upsertLogInCloud = async (entry: ActivityLog) => {
    if (!supabase || !user) return;
    setIsSyncing(true);
    try {
      const { error } = await supabase.from('activity_logs').insert({
        id: entry.id,
        user_id: user.id,
        category: entry.category,
        title: entry.title,
        logged_at: entry.logged_at,
      });
      if (error) throw error;
    } catch (err) {
      const msg = formatSupabaseError(err, 'Failed to save log to cloud');
      setToast({ message: `Cloud save error: ${msg}`, deletedEntry: null });
    } finally {
      setIsSyncing(false);
    }
  };

  const deleteLogInCloud = async (entryId: string) => {
    if (!supabase || !user) return;
    setIsSyncing(true);
    try {
      const { error } = await supabase
        .from('activity_logs')
        .delete()
        .eq('user_id', user.id)
        .eq('id', entryId);
      if (error) throw error;
    } catch (err) {
      const msg = formatSupabaseError(err, 'Failed to delete log from cloud');
      setToast({ message: `Cloud delete error: ${msg}`, deletedEntry: null });
    } finally {
      setIsSyncing(false);
    }
  };

  const upsertDiaryInCloud = async (dateKey: string, content: string, updatedAt: string) => {
    if (!supabase || !user) return;
    setIsSyncing(true);
    try {
      const { error: delErr } = await supabase
        .from('daily_diaries')
        .delete()
        .eq('user_id', user.id)
        .eq('date_key', dateKey);
      if (delErr) throw delErr;

      if (content.trim()) {
        const { error: insErr } = await supabase.from('daily_diaries').insert({
          user_id: user.id,
          date_key: dateKey,
          content,
          updated_at: updatedAt,
        });
        if (insErr) throw insErr;
      }
    } catch (err) {
      const msg = formatSupabaseError(err, 'Failed to save diary to cloud');
      setToast({ message: `Diary sync error: ${msg}`, deletedEntry: null });
    } finally {
      setIsSyncing(false);
    }
  };

  // ==========================================================================
  // DERIVED METRICS & TIMELINE CALCULATIONS
  // ==========================================================================

  const todayKey = useMemo(() => toLocalDateKey(now), [now]);
  const currentDiaryKey = useMemo(() => getManilaDiaryDateKey(now), [now]);
  const prevDiaryKeyRef = useRef<string>(currentDiaryKey);

  useEffect(() => {
    if (prevDiaryKeyRef.current !== currentDiaryKey) {
      const previousKey = prevDiaryKeyRef.current;
      prevDiaryKeyRef.current = currentDiaryKey;
      setNotepadTab('today');
      if (diaries[previousKey]?.content?.trim()) {
        setToast({
          message: `4:00 AM Reset! Saved ${formatDiaryDateHeading(previousKey)} to your diary.`,
          deletedEntry: null,
        });
      }
    }
  }, [currentDiaryKey, diaries]);

  const todayDiaryContent = diaries[currentDiaryKey]?.content || '';

  const sortedDiaryEntries = useMemo(() => {
    return Object.entries(diaries)
      .filter(
        ([, entry]) =>
          entry && typeof entry.content === 'string' && entry.content.trim().length > 0
      )
      .sort(([dateA], [dateB]) => dateB.localeCompare(dateA));
  }, [diaries]);

  const manilaDigitalClock = useMemo(
    () => formatManilaDigitalClock(now, isMilitaryTime),
    [now, isMilitaryTime]
  );

  const sortedLogs = useMemo(() => {
    return [...logs].sort(
      (a, b) => new Date(a.logged_at).getTime() - new Date(b.logged_at).getTime()
    );
  }, [logs]);

  const lastFoodLog = useMemo<ActivityLog | null>(() => {
    for (let i = sortedLogs.length - 1; i >= 0; i--) {
      const meta = getCategoryMeta(sortedLogs[i].category);
      if (meta.isFood) {
        return sortedLogs[i];
      }
    }
    return null;
  }, [sortedLogs]);

  const elapsedFood = useMemo(() => {
    if (!lastFoodLog) return null;
    const diffMs = now.getTime() - new Date(lastFoodLog.logged_at).getTime();
    return getElapsedParts(diffMs);
  }, [lastFoodLog, now]);

  const nextMealTimeLabel = useMemo(() => {
    if (!lastFoodLog) return null;
    const nextMs =
      new Date(lastFoodLog.logged_at).getTime() + targetHours * 60 * 60 * 1000;
    return formatClockTime(new Date(nextMs).toISOString());
  }, [lastFoodLog, targetHours]);

  const todayTimeline = useMemo<EnrichedLog[]>(() => {
    const todays = sortedLogs.filter((item) => toLocalDateKey(item.logged_at) === todayKey);
    let prevFoodTime: number | null = null;

    return todays.map((item) => {
      const meta = getCategoryMeta(item.category);
      const itemMs = new Date(item.logged_at).getTime();
      let gapLabel: string | null = null;

      if (meta.isFood) {
        if (prevFoodTime !== null) {
          gapLabel = formatGapDuration(itemMs - prevFoodTime);
        }
        prevFoodTime = itemMs;
      }

      return { ...item, gapLabel };
    });
  }, [sortedLogs, todayKey]);

  const hasWorkoutToday = useMemo(() => {
    return todayTimeline.some((item) => item.category === 'workout');
  }, [todayTimeline]);

  const logsByDate = useMemo<Record<string, ActivityLog[]>>(() => {
    const map: Record<string, ActivityLog[]> = {};
    sortedLogs.forEach((item) => {
      const key = toLocalDateKey(item.logged_at);
      if (!map[key]) map[key] = [];
      map[key].push(item);
    });
    return map;
  }, [sortedLogs]);

  const calendarCells = useMemo<Array<CalendarDayCell | null>>(() => {
    const year = viewMonthDate.getFullYear();
    const month = viewMonthDate.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<CalendarDayCell | null> = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      const key = toLocalDateKey(d);
      cells.push({
        day,
        dateKey: key,
        items: logsByDate[key] || [],
      });
    }
    return cells;
  }, [viewMonthDate, logsByDate]);

  const monthSummary = useMemo(() => {
    const year = viewMonthDate.getFullYear();
    const month = viewMonthDate.getMonth();
    let meals = 0;
    let workouts = 0;

    sortedLogs.forEach((item) => {
      const d = new Date(item.logged_at);
      if (d.getFullYear() === year && d.getMonth() === month) {
        const meta = getCategoryMeta(item.category);
        if (meta.isFood) meals++;
        if (item.category === 'workout') workouts++;
      }
    });
    return { meals, workouts };
  }, [sortedLogs, viewMonthDate]);

  const selectedDayDetails = useMemo(() => {
    if (!selectedDateKey) return null;
    const rawItems = logsByDate[selectedDateKey] || [];
    let prevFoodTime: number | null = null;
    let mainMealCount = 0;
    let snackDrinkCount = 0;
    let workoutCount = 0;

    const enriched: EnrichedLog[] = rawItems.map((item) => {
      const meta = getCategoryMeta(item.category);
      const itemMs = new Date(item.logged_at).getTime();
      let gapLabel: string | null = null;

      if (meta.isFood) {
        if (prevFoodTime !== null) {
          gapLabel = formatGapDuration(itemMs - prevFoodTime);
        }
        prevFoodTime = itemMs;
      }

      if (meta.id === 'snack_drink') {
        snackDrinkCount++;
      } else if (meta.id === 'workout') {
        workoutCount++;
      } else {
        mainMealCount++;
      }

      return { ...item, gapLabel };
    });

    const [y, m, d] = selectedDateKey.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    const formattedHeading = dateObj.toLocaleDateString([], {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    return {
      dateKey: selectedDateKey,
      heading: formattedHeading,
      items: enriched,
      mainMealCount,
      snackDrinkCount,
      workoutCount,
    };
  }, [selectedDateKey, logsByDate]);

  // ==========================================================================
  // EVENT HANDLERS
  // ==========================================================================

  const handleOpenQuickLog = (catId: CategoryId) => {
    if (!requireCloudSync()) return;
    if (activeQuickCat === catId) {
      setActiveQuickCat(null);
      return;
    }
    setActiveQuickCat(catId);
    setQuickTitle('');
    setQuickOffsetMins(0);
  };

  const handleCreateQuickLog = (e?: React.FormEvent<HTMLFormElement>) => {
    if (e) e.preventDefault();
    if (!requireCloudSync()) return;
    if (!activeQuickCat) return;

    const meta = getCategoryMeta(activeQuickCat);
    const timestamp = new Date(Date.now() - quickOffsetMins * 60 * 1000).toISOString();
    const newEntry: ActivityLog = {
      id: generateLogId(),
      category: activeQuickCat,
      title: quickTitle.trim() || meta.defaultTitle,
      logged_at: timestamp,
    };

    setLogs((prev) => [...prev, newEntry]);
    void upsertLogInCloud(newEntry);
    setActiveQuickCat(null);
    setQuickTitle('');
    setQuickOffsetMins(0);

    setToast({
      message: `Logged ${newEntry.title} at ${formatClockTime(timestamp)}`,
      deletedEntry: null,
    });
  };

  const handleDeleteLog = (entry: ActivityLog) => {
    if (!requireCloudSync()) return;
    setLogs((prev) => prev.filter((item) => item.id !== entry.id));
    void deleteLogInCloud(entry.id);
    setToast({
      message: `Removed "${entry.title}"`,
      deletedEntry: entry,
    });
  };

  const handleUndoDelete = () => {
    if (!requireCloudSync()) return;
    if (!toast?.deletedEntry) return;
    const restored = toast.deletedEntry;
    setLogs((prev) => [...prev, restored]);
    void upsertLogInCloud(restored);
    setToast(null);
  };

  const handleAddPastEntryInDrawer = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!requireCloudSync()) return;
    if (!selectedDateKey) return;

    const [y, m, d] = selectedDateKey.split('-').map(Number);
    const [hh, mm] = (drawerTimeStr || '12:00').split(':').map(Number);
    const targetDate = new Date(y, m - 1, d, hh || 0, mm || 0, 0);

    const meta = getCategoryMeta(drawerCategory);
    const newEntry: ActivityLog = {
      id: generateLogId(),
      category: drawerCategory,
      title: drawerTitle.trim() || meta.defaultTitle,
      logged_at: targetDate.toISOString(),
    };

    setLogs((prev) => [...prev, newEntry]);
    void upsertLogInCloud(newEntry);
    setDrawerTitle('');
    setToast({
      message: `Added ${newEntry.title} on ${selectedDateKey}`,
      deletedEntry: null,
    });
  };

  const handleClearAllLogs = async () => {
    if (!requireCloudSync()) return;
    purgeDeviceLogCache();
    setLogs([]);
    setDiaries({});
    if (supabase && user) {
      await Promise.all([
        supabase.from('activity_logs').delete().eq('user_id', user.id),
        supabase.from('daily_diaries').delete().eq('user_id', user.id),
      ]);
    }
    setToast({
      message: 'Cleared all logs & diaries from screen "Nyaa!"',
      deletedEntry: null,
    });
  };

  const handleDiaryContentChange = (nextText: string) => {
    if (!requireCloudSync()) return;
    const updatedAt = new Date().toISOString();
    setDiaries((prev) => {
      if (!nextText || nextText.trim() === '') {
        const copy = { ...prev };
        delete copy[currentDiaryKey];
        return copy;
      }
      return {
        ...prev,
        [currentDiaryKey]: {
          content: nextText,
          updatedAt,
        },
      };
    });
    void upsertDiaryInCloud(currentDiaryKey, nextText, updatedAt);
  };

  const handleAuthSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!supabase) {
      setAuthError('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env');
      return;
    }
    setAuthError(null);
    setAuthLoading(true);

    try {
      if (authModal.mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email: authEmail.trim(),
          password: authPassword,
        });
        if (error) throw error;
        setAuthModal({ open: false, mode: 'signin' });
        setAuthPassword('');
        setToast({
          message: 'Account created! Cloud sync is now active.',
          deletedEntry: null,
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: authEmail.trim(),
          password: authPassword,
        });
        if (error) throw error;
        setAuthModal({ open: false, mode: 'signin' });
        setAuthPassword('');
        setToast({
          message: 'Signed in! Syncing your logs & diaries...',
          deletedEntry: null,
        });
      }
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : 'Authentication failed';
      if (rawMsg.toLowerCase().includes('rate limit')) {
        setAuthError(
          'Supabase email limit reached (2/hr). Disable "Confirm email" in Supabase → Auth → Providers → Email, or switch to Sign In if you already registered.'
        );
      } else {
        setAuthError(rawMsg);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    try {
      await supabase.auth.signOut();
      purgeDeviceLogCache();
      setLogs([]);
      setDiaries({});
      setToast({
        message: 'Signed out. Your logs remain safely saved in your cloud account!',
        deletedEntry: null,
      });
    } catch {
      // Ignore sign-out errors
    }
  };

  // ==========================================================================
  // GLASSMORPHISM STYLE TOKENS
  // ==========================================================================

  const glassCardClass = isDark
    ? 'bg-slate-900/55 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/35 text-[#F8F5F0]'
    : 'bg-white/45 backdrop-blur-md border border-white/65 shadow-lg shadow-amber-950/5 text-[#2D2424]';

  const glassSubCardClass = isDark
    ? 'bg-white/5 border border-white/10 hover:bg-white/10'
    : 'bg-white/50 border border-white/65 hover:bg-white/75';

  const mutedTextClass = isDark ? 'text-slate-300/80' : 'text-[#2D2424]/70';

  return {
    activeNeon,
    activeQuickCat,
    authEmail,
    authError,
    authLoading,
    authModal,
    authPassword,
    calendarCells,
    currentDiaryKey,
    deleteLogInCloud,
    diaries,
    drawerCategory,
    drawerTimeStr,
    drawerTitle,
    elapsedFood,
    formatSupabaseError,
    generateLogId,
    glassCardClass,
    glassSubCardClass,
    handleAddPastEntryInDrawer,
    handleAuthSubmit,
    handleClearAllLogs,
    handleCreateQuickLog,
    handleDeleteLog,
    handleDiaryContentChange,
    handleOpenQuickLog,
    handleSignOut,
    handleUndoDelete,
    hasWorkoutToday,
    isDark,
    isMilitaryTime,
    isNotepadOpen,
    isSyncing,
    lastFoodLog,
    logs,
    logsByDate,
    manilaDigitalClock,
    monthSummary,
    mutedTextClass,
    neonIndex,
    nextMealTimeLabel,
    notepadTab,
    now,
    prevDiaryKeyRef,
    quickOffsetMins,
    quickTitle,
    requireCloudSync,
    selectedDateKey,
    selectedDayDetails,
    setActiveQuickCat,
    setAuthEmail,
    setAuthError,
    setAuthLoading,
    setAuthModal,
    setAuthPassword,
    setDiaries,
    setDrawerCategory,
    setDrawerTimeStr,
    setDrawerTitle,
    setIsDark,
    setIsMilitaryTime,
    setIsNotepadOpen,
    setIsSyncing,
    setLogs,
    setNeonIndex,
    setNotepadTab,
    setNow,
    setQuickOffsetMins,
    setQuickTitle,
    setSelectedDateKey,
    setTargetHours,
    setToast,
    setUser,
    setViewMonthDate,
    sortedDiaryEntries,
    sortedLogs,
    targetHours,
    toast,
    todayDiaryContent,
    todayKey,
    todayTimeline,
    upsertDiaryInCloud,
    upsertLogInCloud,
    user,
    viewMonthDate,
  };
}

export type AppController = ReturnType<typeof useAppController>;
