import { Clock, X, Check } from 'lucide-react';
import { CATEGORIES, getCategoryMeta } from '../constants';
import { PawIcon } from './AppVisuals';
import type { AppController } from '../hooks/useAppController';

type ControllerProps = { controller: AppController };

export function QuickLogCard({ controller }: ControllerProps) {
  const { activeQuickCat, glassCardClass, handleCreateQuickLog, handleOpenQuickLog, isDark, mutedTextClass, quickOffsetMins, quickTitle, setActiveQuickCat, setQuickOffsetMins, setQuickTitle } = controller;
  return (
    <div className={`rounded-3xl p-4 sm:p-5 transition-all ${glassCardClass}`}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold tracking-tight flex items-center gap-1.5">
                  <PawIcon className="w-4 h-4 text-amber-500" />
                  PawPrint Log
                </h2>
                <span className={`text-[11px] ${mutedTextClass}`}>6 categories</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.values(CATEGORIES).map((cat) => {
                  const Icon = cat.icon;
                  const isSelected = activeQuickCat === cat.id;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleOpenQuickLog(cat.id)}
                      className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-2xl border font-bold text-xs text-center transition-all duration-200 cursor-pointer active:scale-95 hover:!bg-[#39FF14] hover:!border-[#39FF14] hover:!text-slate-950 hover:shadow-[0_0_20px_rgba(57,255,20,0.65)] ${
                        isSelected
                          ? isDark
                            ? cat.pillActiveDark
                            : cat.pillActiveLight
                          : isDark
                          ? 'bg-white/8 border-white/15 text-slate-100'
                          : 'bg-white/60 border-white/80 text-[#2D2424] shadow-sm'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="leading-tight">{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              {activeQuickCat && (
                <form
                  onSubmit={handleCreateQuickLog}
                  className={`mt-3.5 p-3.5 rounded-2xl border transition-all ${
                    isDark
                      ? 'bg-slate-950/60 border-white/15'
                      : 'bg-white/75 border-white/85 shadow-inner'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold flex items-center gap-1.5">
                      Logging {getCategoryMeta(activeQuickCat).label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveQuickCat(null)}
                      className={`p-1 rounded-lg transition-colors cursor-pointer ${
                        isDark
                          ? 'hover:bg-white/10 text-slate-400'
                          : 'hover:bg-black/5 text-slate-500'
                      }`}
                      aria-label="Close quick log"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={quickTitle}
                    onChange={(e) => setQuickTitle(e.target.value)}
                    placeholder={getCategoryMeta(activeQuickCat).placeholder}
                    className={`w-full px-3 py-2 rounded-xl text-xs font-medium border outline-none transition-all ${
                      isDark
                        ? 'bg-white/10 border-white/15 text-white placeholder:text-slate-400 focus:border-amber-400'
                        : 'bg-white/90 border-amber-900/15 text-[#2D2424] placeholder:text-[#2D2424]/45 focus:border-amber-500'
                    }`}
                    autoFocus
                  />

                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {getCategoryMeta(activeQuickCat).suggestions.map((sug) => (
                      <button
                        key={sug}
                        type="button"
                        onClick={() => setQuickTitle(sug)}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/15'
                            : 'bg-amber-500/10 border-amber-500/25 text-amber-950 hover:bg-amber-500/20'
                        }`}
                      >
                        + {sug}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2.5 border-t border-current/10">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 opacity-60 mr-0.5" />
                      {[
                        { mins: 0, label: 'Now' },
                        { mins: 15, label: '-15m' },
                        { mins: 30, label: '-30m' },
                        { mins: 60, label: '-1h' },
                      ].map((chip) => (
                        <button
                          key={chip.mins}
                          type="button"
                          onClick={() => setQuickOffsetMins(chip.mins)}
                          className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                            quickOffsetMins === chip.mins
                              ? isDark
                                ? 'bg-amber-400 text-slate-950 border-amber-300'
                                : 'bg-amber-500 text-white border-amber-600'
                              : isDark
                              ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                              : 'bg-white/60 border-black/10 text-[#2D2424]/80 hover:bg-white'
                          }`}
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="submit"
                      className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer active:scale-95 ${
                        isDark
                          ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                          : 'bg-[#2D2424] text-white hover:bg-[#433636]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      Save Log
                    </button>
                  </div>
                </form>
              )}
            </div>
  );
}
