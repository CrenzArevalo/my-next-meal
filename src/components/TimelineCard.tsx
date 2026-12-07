import { Clock, Trash2, Flame } from 'lucide-react';
import { getCategoryMeta } from '../constants';
import { formatClockTime } from '../lib/dateUtils';
import type { AppController } from '../hooks/useAppController';

type ControllerProps = { controller: AppController };

export function TimelineCard({ controller }: ControllerProps) {
  const { glassCardClass, glassSubCardClass, handleDeleteLog, isDark, mutedTextClass, todayTimeline } = controller;
  return (
    <div className={`rounded-3xl p-4 sm:p-5 transition-all ${glassCardClass}`}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold tracking-tight flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-500" />
                  Today’s Timeline
                </h2>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    isDark ? 'bg-white/10 text-slate-200' : 'bg-white/65 text-[#2D2424]'
                  }`}
                >
                  {todayTimeline.length} {todayTimeline.length === 1 ? 'entry' : 'entries'}
                </span>
              </div>

              {todayTimeline.length === 0 ? (
                <div
                  className={`py-7 px-4 rounded-2xl border border-dashed text-center text-xs ${
                    isDark
                      ? 'border-white/15 text-slate-400'
                      : 'border-[#2D2424]/20 text-[#2D2424]/60'
                  }`}
                >
                  No entries logged today yet. Tap a category above to start logging!
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                  {todayTimeline.map((entry) => {
                    const meta = getCategoryMeta(entry.category);
                    const Icon = meta.icon;

                    return (
                      <div key={entry.id} className="space-y-1.5">
                        {entry.gapLabel && (
                          <div className="flex items-center gap-2 px-3">
                            <div className="h-px flex-1 bg-amber-500/25" />
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                                isDark
                                  ? 'bg-amber-400/10 text-amber-300 border-amber-400/25'
                                  : 'bg-amber-500/15 text-amber-950 border-amber-500/30'
                              }`}
                            >
                              <Flame className="w-2.5 h-2.5" />
                              {entry.gapLabel}
                            </span>
                            <div className="h-px flex-1 bg-amber-500/25" />
                          </div>
                        )}

                        <div
                          className={`group flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-2xl border transition-all ${glassSubCardClass}`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center border shrink-0 ${
                                isDark ? meta.darkBadge : meta.lightBadge
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold truncate">{entry.title}</p>
                              <p className={`text-[11px] ${mutedTextClass}`}>
                                {formatClockTime(entry.logged_at)} · {meta.label}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDeleteLog(entry)}
                            aria-label={`Delete ${entry.title}`}
                            className={`p-1.5 rounded-xl opacity-75 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer ${
                              isDark
                                ? 'hover:bg-rose-500/20 text-rose-300'
                                : 'hover:bg-rose-500/15 text-rose-700'
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
  );
}
