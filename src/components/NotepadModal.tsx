import { X, Check, BookOpen } from 'lucide-react';
import { NOTEPAD_NEON_THEMES } from '../constants';
import { formatDiaryDateHeading } from '../lib/dateUtils';
import { PawIcon } from './AppVisuals';
import type { AppController } from '../hooks/useAppController';

type ControllerProps = { controller: AppController };

export function NotepadModal({ controller }: ControllerProps) {
  const { activeNeon, currentDiaryKey, handleDiaryContentChange, isDark, isNotepadOpen, mutedTextClass, notepadTab, setIsNotepadOpen, setNeonIndex, setNotepadTab, setToast, sortedDiaryEntries, todayDiaryContent } = controller;
  return (
    <>
      {isNotepadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setIsNotepadOpen(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeNeon.name} Daily Diary Notepad`}
            style={{
              borderColor: activeNeon.hex,
              boxShadow: `0 0 45px rgba(${activeNeon.rgb}, 0.48)`,
              backgroundColor: isDark ? activeNeon.darkBg : activeNeon.lightBg,
            }}
            className={`relative z-10 w-full max-w-lg rounded-3xl border-2 p-5 sm:p-6 backdrop-blur-2xl transition-all duration-300 ${
              isDark ? 'text-[#F8F5F0]' : 'text-[#2D2424]'
            }`}
          >
            <div
              style={{ borderColor: `rgba(${activeNeon.rgb}, 0.32)` }}
              className="flex items-start justify-between gap-3 pb-3.5 border-b transition-colors duration-300"
            >
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setNeonIndex((prev) => (prev + 1) % NOTEPAD_NEON_THEMES.length)
                  }
                  title="Click pawprint to switch neon color!"
                  aria-label={`Current theme ${activeNeon.name}. Click pawprint to switch neon color`}
                  style={{
                    backgroundColor: activeNeon.hex,
                    color: activeNeon.buttonText,
                    boxShadow: `0 0 20px rgba(${activeNeon.rgb}, 0.88)`,
                  }}
                  className="group relative w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 cursor-pointer transition-all duration-200 hover:scale-110 active:scale-90"
                >
                  <PawIcon className="w-5 h-5 transition-transform duration-200 group-hover:rotate-12" />
                </button>

                <div>
                  <h3 className="text-base sm:text-lg font-extrabold tracking-tight flex flex-wrap items-center gap-2">
                    <span>Neko Diary Notepad</span>
                    <button
                      type="button"
                      onClick={() =>
                        setNeonIndex((prev) => (prev + 1) % NOTEPAD_NEON_THEMES.length)
                      }
                      title="Click to cycle neon color"
                      style={{
                        backgroundColor: `rgba(${activeNeon.rgb}, 0.18)`,
                        color: isDark ? activeNeon.hex : '#2D2424',
                        borderColor: `rgba(${activeNeon.rgb}, 0.55)`,
                      }}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border cursor-pointer hover:scale-105 active:scale-95 transition-all"
                    >
                      {activeNeon.name}
                    </button>
                  </h3>
                  <p className={`text-[11px] font-medium mt-0.5 ${mutedTextClass}`}>
                    {formatDiaryDateHeading(currentDiaryKey)} · Tap paw for neon colors
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsNotepadOpen(false)}
                aria-label="Close diary notepad"
                style={{
                  borderColor: `rgba(${activeNeon.rgb}, 0.45)`,
                  color: isDark ? activeNeon.hex : '#2D2424',
                }}
                className="p-2 rounded-xl border hover:opacity-80 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 my-3.5">
              <div
                style={{ borderColor: `rgba(${activeNeon.rgb}, 0.35)` }}
                className={`inline-flex items-center p-1 rounded-full border ${
                  isDark ? 'bg-black/40' : 'bg-white/75'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setNotepadTab('today')}
                  style={
                    notepadTab === 'today'
                      ? {
                          backgroundColor: activeNeon.hex,
                          color: activeNeon.buttonText,
                          boxShadow: `0 0 14px rgba(${activeNeon.rgb}, 0.75)`,
                        }
                      : { color: isDark ? activeNeon.hex : '#2D2424' }
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer"
                >
                  <PawIcon className="w-3 h-3" />
                  Today’s Note
                </button>

                <button
                  type="button"
                  onClick={() => setNotepadTab('archive')}
                  style={
                    notepadTab === 'archive'
                      ? {
                          backgroundColor: activeNeon.hex,
                          color: activeNeon.buttonText,
                          boxShadow: `0 0 14px rgba(${activeNeon.rgb}, 0.75)`,
                        }
                      : { color: isDark ? activeNeon.hex : '#2D2424' }
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer"
                >
                  <BookOpen className="w-3 h-3" />
                  Saved Diaries ({sortedDiaryEntries.length})
                </button>
              </div>

              {notepadTab === 'today' && todayDiaryContent.trim().length > 0 && (
                <span
                  style={{ color: isDark ? activeNeon.hex : '#2D2424' }}
                  className="inline-flex items-center gap-1 text-[11px] font-extrabold"
                >
                  <Check className="w-3.5 h-3.5" />
                  Saved for today
                </span>
              )}
            </div>

            {notepadTab === 'today' ? (
              <div>
                <textarea
                  value={todayDiaryContent}
                  onChange={(e) => handleDiaryContentChange(e.target.value)}
                  rows={8}
                  placeholder="Write anything on your mind today—thoughts, cravings, mood, workout wins... Everything here is automatically synced to Supabase and resets to blank at 4:00 AM!"
                  autoFocus
                  style={{
                    borderColor: activeNeon.hex,
                    boxShadow: `0 0 18px rgba(${activeNeon.rgb}, 0.22)`,
                    backgroundColor: isDark
                      ? activeNeon.darkTextarea
                      : 'rgba(255, 255, 255, 0.92)',
                  }}
                  className={`w-full rounded-2xl p-4 text-sm leading-relaxed border-2 outline-none resize-none transition-all duration-300 ${
                    isDark
                      ? 'text-[#F8F5F0] placeholder:text-white/40'
                      : 'text-[#2D2424] placeholder:text-[#2D2424]/45'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mt-3.5">
                  <span className={`text-[11px] font-medium ${mutedTextClass}`}>
                    {todayDiaryContent.length} chars · Synced to {currentDiaryKey}
                  </span>

                  <div className="flex items-center gap-2">
                    {todayDiaryContent.length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleDiaryContentChange('')}
                        style={{
                          borderColor: `rgba(${activeNeon.rgb}, 0.5)`,
                          color: isDark ? activeNeon.hex : '#2D2424',
                        }}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold border hover:opacity-80 transition-all cursor-pointer"
                      >
                        Clear
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setIsNotepadOpen(false);
                        if (todayDiaryContent.trim()) {
                          setToast({
                            message: `Diary saved for ${formatDiaryDateHeading(currentDiaryKey)}!`,
                            deletedEntry: null,
                          });
                        }
                      }}
                      style={{
                        backgroundColor: activeNeon.hex,
                        color: activeNeon.buttonText,
                        boxShadow: `0 0 18px rgba(${activeNeon.rgb}, 0.75)`,
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-extrabold hover:opacity-90 transition-all cursor-pointer active:scale-95"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Save &amp; Close
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {sortedDiaryEntries.length === 0 ? (
                  <div
                    style={{ borderColor: `rgba(${activeNeon.rgb}, 0.35)` }}
                    className={`py-8 px-4 rounded-2xl border border-dashed text-center text-xs ${mutedTextClass}`}
                  >
                    No saved daily diaries yet. Notes automatically archive here at 4:00 AM!
                  </div>
                ) : (
                  sortedDiaryEntries.map(([dateKey, entry]) => (
                    <div
                      key={dateKey}
                      style={{
                        borderColor: `rgba(${activeNeon.rgb}, 0.35)`,
                        backgroundColor: isDark
                          ? 'rgba(255, 255, 255, 0.04)'
                          : 'rgba(255, 255, 255, 0.75)',
                      }}
                      className="p-3.5 rounded-2xl border space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ color: isDark ? activeNeon.hex : '#2D2424' }}
                          className="text-xs font-extrabold"
                        >
                          {formatDiaryDateHeading(dateKey)} ({dateKey})
                        </span>
                        <span className={`text-[10px] font-medium ${mutedTextClass}`}>
                          {dateKey === currentDiaryKey ? 'Active Today' : 'Archived'}
                        </span>
                      </div>
                      <p className="text-xs whitespace-pre-wrap leading-relaxed">
                        {entry.content}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
