/**
 * Formats a Date or ISO string into local YYYY-MM-DD key for calendar grouping
 */
export function toLocalDateKey(input: Date | string): string {
  const d = input instanceof Date ? input : new Date(input);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats an ISO timestamp into readable local clock time (e.g., "7:38 AM")
 */
export function formatClockTime(isoString: string): string {
  const d = new Date(isoString);
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

/**
 * Splits elapsed milliseconds into zero-padded HH, MM, SS and fractional hours
 */
export function getElapsedParts(ms: number): {
  hours: string;
  minutes: string;
  seconds: string;
  totalHours: number;
} {
  const safeMs = Math.max(0, ms);
  const totalSeconds = Math.floor(safeMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    totalHours: safeMs / (1000 * 60 * 60),
  };
}

/**
 * Formats a Date into live Asia/Manila time in either Military (24h) or standard 12h format
 */
export function formatManilaDigitalClock(date: Date, isMilitary: boolean): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    hourCycle: isMilitary ? 'h23' : 'h12',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
}

/**
 * Computes the active diary YYYY-MM-DD key using a 4:00 AM daily boundary (Asia/Manila).
 * Any note written before 4:00 AM stays in that day's diary; at 4:00 AM it rolls over
 * to the new day so the notepad resets to blank while keeping past diaries saved.
 */
export function getManilaDiaryDateKey(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const getPart = (type: string): number =>
    Number(parts.find((p) => p.type === type)?.value || 0);
  const year = getPart('year');
  const month = getPart('month');
  const day = getPart('day');
  const hour = getPart('hour');

  const diaryDate = new Date(Date.UTC(year, month - 1, day));
  if (hour < 4) {
    diaryDate.setUTCDate(diaryDate.getUTCDate() - 1);
  }

  const y = diaryDate.getUTCFullYear();
  const m = String(diaryDate.getUTCMonth() + 1).padStart(2, '0');
  const d = String(diaryDate.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Formats a YYYY-MM-DD diary key into a readable heading (e.g., "Monday, Nov 30, 2026")
 */
export function formatDiaryDateHeading(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Formats millisecond gap between consecutive food/drink logs into a crisp badge label
 */
export function formatGapDuration(ms: number): string {
  if (ms <= 0) return '0m gap';
  const totalMins = Math.round(ms / (1000 * 60));
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hrs === 0) return `${mins}m gap`;
  if (mins === 0) return `${hrs}h gap`;
  return `${hrs}h ${mins}m gap`;
}
