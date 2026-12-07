import { TARGET_OPTIONS, getCategoryMeta } from '../constants';
import { formatClockTime } from '../lib/dateUtils';
import { MoodCatCompanion, FastingProgressRing } from './AppVisuals';
import type { AppController } from '../hooks/useAppController';

type ControllerProps = { controller: AppController };

export function HeroCard({ controller }: ControllerProps) {
  const { elapsedFood, glassCardClass, glassSubCardClass, hasWorkoutToday, isDark, lastFoodLog, mutedTextClass, nextMealTimeLabel, setTargetHours, targetHours } = controller;
  return (
    <div className={`rounded-3xl p-5 sm:p-6 pt-7 relative transition-all ${glassCardClass}`}>
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                <MoodCatCompanion
                  hoursSinceLastFood={elapsedFood ? elapsedFood.totalHours : null}
                  hasWorkoutToday={hasWorkoutToday}
                  isDark={isDark}
                />

                <div
                  className={`inline-flex items-center p-1 rounded-full border text-[11px] font-semibold ${
                    isDark
                      ? 'bg-slate-950/45 border-white/10'
                      : 'bg-white/55 border-white/75'
                  }`}
                >
                  {TARGET_OPTIONS.map((opt) => {
                    const active = targetHours === opt.hours;
                    return (
                      <button
                        key={opt.hours}
                        type="button"
                        onClick={() => setTargetHours(opt.hours)}
                        className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
                          active
                            ? isDark
                              ? 'bg-amber-400 text-slate-950 font-bold shadow-sm'
                              : 'bg-amber-500 text-white font-bold shadow-sm'
                            : isDark
                            ? 'text-slate-300 hover:text-white'
                            : 'text-[#2D2424]/70 hover:text-[#2D2424]'
                        }`}
                      >
                        {opt.hours}h
                      </button>
                    );
                  })}
                </div>
              </div>

              <FastingProgressRing
                elapsedHours={elapsedFood ? elapsedFood.totalHours : null}
                targetHours={targetHours}
                isDark={isDark}
              >
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${
                    isDark ? 'text-amber-300/90' : 'text-amber-900/80'
                  }`}
                >
                  Since Last Meal
                </span>

                {elapsedFood && lastFoodLog ? (
                  <>
                    <div className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums leading-none">
                      {elapsedFood.hours}h {elapsedFood.minutes}m{' '}
                      <span className="text-lg sm:text-xl opacity-80">{elapsedFood.seconds}s</span>
                    </div>
                    <p className={`text-xs font-medium mt-1.5 ${mutedTextClass}`}>
                      Last ate at{' '}
                      <span className="font-bold underline decoration-amber-500/50">
                        {formatClockTime(lastFoodLog.logged_at)}
                      </span>
                    </p>
                    <span
                      className={`mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        elapsedFood.totalHours >= targetHours
                          ? isDark
                            ? 'bg-emerald-400/20 text-emerald-300'
                            : 'bg-emerald-500/20 text-emerald-950'
                          : isDark
                          ? 'bg-white/10 text-amber-200'
                          : 'bg-amber-500/15 text-amber-950'
                      }`}
                    >
                      {`Your next meal is ${nextMealTimeLabel}`}
                    </span>
                  </>
                ) : (
                  <>
                    <div className="text-2xl font-extrabold tabular-nums">--h --m --s</div>
                    <p className={`text-xs mt-1 ${mutedTextClass}`}>
                      Log a meal or snack to start!
                    </p>
                  </>
                )}
              </FastingProgressRing>

              {lastFoodLog && (
                <div
                  className={`mt-2 px-3.5 py-2 rounded-2xl border flex items-center justify-between text-xs ${glassSubCardClass}`}
                >
                  <span className="flex items-center gap-2 font-medium truncate">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span className="truncate">{lastFoodLog.title}</span>
                  </span>
                  <span
                    className={`shrink-0 ml-2 uppercase text-[10px] font-bold ${mutedTextClass}`}
                  >
                    {getCategoryMeta(lastFoodLog.category).label}
                  </span>
                </div>
              )}
            </div>
  );
}
