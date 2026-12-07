import { Sun, Moon, Sparkles, RotateCcw, BookOpen, LogIn, LogOut, Cloud } from 'lucide-react';
import { PawIcon } from './AppVisuals';
import { supabase } from '../lib/supabase';
import type { AppController } from '../hooks/useAppController';

type ControllerProps = { controller: AppController };

export function Header({ controller }: ControllerProps) {
  const { handleClearAllLogs, handleSignOut, isDark, isMilitaryTime, isNotepadOpen, isSyncing, manilaDigitalClock, mutedTextClass, now, requireCloudSync, setAuthError, setAuthModal, setIsDark, setIsMilitaryTime, setIsNotepadOpen, setNotepadTab, todayDiaryContent, user } = controller;
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 mb-6">
          {/* Left Brand Block */}
          <div className="flex items-center gap-3">
            <div
              className={`group w-11 h-11 rounded-2xl flex items-center justify-center border transition-all duration-200 hover:scale-110 hover:-translate-y-0.5 cursor-pointer ${
                isDark
                  ? 'bg-amber-400/20 border-amber-300/30 text-amber-300 shadow-lg shadow-amber-500/10 hover:shadow-amber-400/30'
                  : 'bg-white/65 border-white/85 text-amber-700 shadow-md shadow-amber-900/5 hover:shadow-lg'
              }`}
            >
              <PawIcon className="w-6 h-6 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-12" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  My Next Meal
                </h1>
                <span
                  className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                    isDark
                      ? 'bg-white/10 border-white/15 text-amber-200'
                      : 'bg-white/60 border-white/75 text-amber-950'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Cozy Meal &amp; Fitness Tracker
                </span>
              </div>
              <p className={`text-xs sm:text-sm ${mutedTextClass}`}>
                {now.toLocaleDateString([], {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>

          {/* Center Live Digital Clock + Neko Diary Notepad Pill */}
          <div className="order-3 md:order-2 w-full md:w-auto flex justify-center">
            <div
              className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
                isDark
                  ? 'bg-slate-900/70 border-[#FF10F0]/55 shadow-[0_0_20px_rgba(255,16,240,0.22)]'
                  : 'bg-white/75 border-[#FF10F0]/45 shadow-[0_4px_18px_rgba(255,16,240,0.16)]'
              }`}
            >
              <button
                type="button"
                onClick={() => setIsMilitaryTime((prev) => !prev)}
                title={
                  isMilitaryTime
                    ? '24-hour mode active — click to switch to 12-hour time'
                    : '12-hour mode active — click to switch to 24-hour time'
                }
                aria-label="Toggle 12-hour or 24-hour time format"
                className={`flex items-center justify-center w-7 h-7 rounded-xl border transition-all duration-200 cursor-pointer active:scale-90 hover:scale-110 ${
                  isDark
                    ? 'bg-[#FF10F0]/20 border-[#FF10F0]/50 text-[#FF10F0] hover:bg-[#FF10F0] hover:text-white'
                    : 'bg-[#FF10F0]/15 border-[#FF10F0]/40 text-[#FF10F0] hover:bg-[#FF10F0] hover:text-white'
                }`}
              >
                <PawIcon className="w-4 h-4 drop-shadow-[0_0_8px_rgba(255,16,240,0.9)]" />
              </button>

              <button
                type="button"
                onClick={() => setIsMilitaryTime((prev) => !prev)}
                title="Click to toggle 12-hour / 24-hour format"
                className="text-base sm:text-lg font-extrabold tracking-wider tabular-nums px-1 cursor-pointer hover:opacity-80 transition-opacity"
              >
                {manilaDigitalClock}
              </button>

              <button
                type="button"
                onClick={() => {
                  setNotepadTab('today');
                  setIsNotepadOpen((prev) => !prev);
                }}
                title="Open daily diary notepad (resets at 4:00 AM)"
                aria-label="Open daily diary notepad"
                className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all duration-200 cursor-pointer active:scale-95 hover:scale-105 ${
                  isNotepadOpen
                    ? 'bg-[#FF10F0] border-[#FF10F0] text-white shadow-[0_0_16px_rgba(255,16,240,0.85)]'
                    : isDark
                    ? 'bg-[#FF10F0]/20 border-[#FF10F0]/55 text-pink-200 hover:bg-[#FF10F0] hover:text-white hover:shadow-[0_0_16px_rgba(255,16,240,0.85)]'
                    : 'bg-[#FF10F0]/15 border-[#FF10F0]/45 text-[#86198F] hover:bg-[#FF10F0] hover:text-white hover:shadow-[0_0_16px_rgba(255,16,240,0.75)]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Diary</span>
                {todayDiaryContent.trim().length > 0 && (
                  <span
                    className="w-2 h-2 rounded-full bg-[#39FF14] shadow-[0_0_8px_#39FF14]"
                    title="Entry saved for today"
                  />
                )}
              </button>
            </div>
          </div>

          {/* Right Controls: Theme Toggle, Cloud Sync & Original Clear Button */}
          <div className="flex flex-col items-end gap-1.5 order-2 md:order-3">
            <div className="flex items-center gap-2">
              {supabase && (
                user ? (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    title={`Signed in as ${user.email || 'user'} — click to sign out`}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-emerald-400/20 border-emerald-400/35 text-emerald-200 hover:bg-emerald-400/30'
                        : 'bg-emerald-500/15 border-emerald-600/30 text-emerald-950 hover:bg-emerald-500/25'
                    }`}
                  >
                    <Cloud className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="hidden md:inline">
                      {isSyncing ? 'Syncing...' : 'Tracking'}
                    </span>
                    <LogOut className="w-3 h-3 opacity-75" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAuthError(null);
                      setAuthModal({ open: true, mode: 'signin' });
                    }}
                    title="Sign in to sync meals and 4:00 AM diaries to Supabase"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-slate-900/65 backdrop-blur-xl border-amber-300/35 text-amber-200 hover:bg-white/10'
                        : 'bg-white/65 backdrop-blur-md border-amber-500/40 text-amber-950 hover:bg-white/85'
                    }`}
                  >
                    <LogIn className="w-3.5 h-3.5 text-amber-500" />
                    <span className="hidden md:inline">Sign In</span>
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => {
                  if (!requireCloudSync()) return;
                  setIsDark((prev) => !prev);
                }}
                aria-label={
                  isDark ? 'Switch to Cozy Daylight theme' : 'Switch to Lo-Fi Midnight theme'
                }
                className={`group relative inline-flex items-center gap-1 p-1.5 rounded-full border transition-all duration-300 cursor-pointer ${
                  isDark
                    ? 'bg-slate-900/65 backdrop-blur-xl border-white/20 shadow-lg shadow-indigo-950/50'
                    : 'bg-white/60 backdrop-blur-md border-white/80 shadow-md shadow-amber-900/10'
                }`}
              >
                <span
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                    !isDark
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Daylight</span>
                </span>

                <span
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                    isDark
                      ? 'bg-indigo-500 text-white shadow-sm'
                      : 'text-[#2D2424]/60 group-hover:text-[#2D2424]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Midnight</span>
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleClearAllLogs}
              title="Clear all logs & diaries"
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                isDark
                  ? 'bg-slate-900/55 backdrop-blur-md border-white/15 text-slate-300 hover:bg-white/10'
                  : 'bg-white/55 backdrop-blur-md border-white/70 text-[#2D2424]/80 hover:bg-white/80'
              }`}
            >
              <RotateCcw className="w-3 h-3" />
              Clear
            </button>
          </div>
        </header>
  );
}
