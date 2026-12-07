import { useEffect, useMemo, useRef, useState } from 'react';
import { formatDiaryDateHeading, getManilaDiaryDateKey } from '../lib/dateUtils';
import { loadDiaries } from '../lib/storage';
import type { DiaryEntry, SetState, ToastState } from '../types';

/** Daily-diary state (4:00 AM Manila rollover), derived values and the edit handler. */
export function useDiary(
  now: Date,
  setNotepadTab: SetState<'today' | 'archive'>,
  setToast: SetState<ToastState | null>
) {
  // Daily Diary Notepad state (keyed by 4:00 AM reset date key)
  const [diaries, setDiaries] = useState<Record<string, DiaryEntry>>(loadDiaries);

  const currentDiaryKey = useMemo(() => getManilaDiaryDateKey(now), [now]);
  const prevDiaryKeyRef = useRef<string>(currentDiaryKey);

  // Detect live 4:00 AM rollover so the active notepad resets to blank while keeping yesterday's diary saved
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

  const handleDiaryContentChange = (nextText: string) => {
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
          updatedAt: new Date().toISOString(),
        },
      };
    });
  };

  return {
    diaries,
    setDiaries,
    currentDiaryKey,
    todayDiaryContent,
    sortedDiaryEntries,
    handleDiaryContentChange,
  };
}
