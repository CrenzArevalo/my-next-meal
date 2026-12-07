import { useMemo } from 'react';
import {
  formatClockTime,
  formatGapDuration,
  getElapsedParts,
  toLocalDateKey,
} from '../lib/dateUtils';
import { getCategoryMeta } from '../constants';
import type { ActivityLog, CalendarDayCell, DayDetails, EnrichedLog } from '../types';

/** All derived timeline / calendar / day-detail values computed from the raw activity logs. */
export function useLogMetrics(
  logs: ActivityLog[],
  now: Date,
  targetHours: number,
  viewMonthDate: Date,
  selectedDateKey: string | null
) {
  const todayKey = useMemo(() => toLocalDateKey(now), [now]);

  const sortedLogs = useMemo(() => {
    return [...logs].sort(
      (a, b) => new Date(a.logged_at).getTime() - new Date(b.logged_at).getTime()
    );
  }, [logs]);

  // Latest food/drink entry (Breakfast, Lunch, Brunch, Dinner, or Snack or Drinks)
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

  const selectedDayDetails = useMemo<DayDetails | null>(() => {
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

  return {
    todayKey,
    lastFoodLog,
    elapsedFood,
    nextMealTimeLabel,
    todayTimeline,
    hasWorkoutToday,
    calendarCells,
    monthSummary,
    selectedDayDetails,
  };
}
