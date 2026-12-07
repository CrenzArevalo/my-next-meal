import { Plus, Trash2, X } from 'lucide-react';
import { CATEGORIES, getCategoryMeta } from '../constants';
import { formatClockTime } from '../lib/dateUtils';
import { PawIcon } from './AppVisuals';
import type { AppController } from '../hooks/useAppController';

type ControllerProps = { controller: AppController };

export function DayDrawer({ controller }: ControllerProps) {
  const { drawerCategory, drawerTimeStr, drawerTitle, glassSubCardClass, handleAddPastEntryInDrawer, handleDeleteLog, isDark, mutedTextClass, selectedDayDetails, setDrawerCategory, setDrawerTimeStr, setDrawerTitle, setSelectedDateKey } = controller;
  return (
    <>
      {selectedDayDetails && (
        <div className="fixed inset-0 z-40 flex justify-end items-end md:items-stretch">
          <div
            onClick={() => setSelectedDateKey(null)}
            className="fixed inset-0 bg-black/35 backdrop-blur-xs transition-opacity"
          />

          <aside
            className={`relative z-50 w-full md:w-[440px] max-h-[88vh] md:max-h-screen rounded-t-3xl md:rounded-none md:rounded-l-3xl border-t md:border-t-0 md:border-l p-5 sm:p-6 flex flex-col overflow-hidden shadow-2xl transition-all ${
              isDark
                ? 'bg-slate-900/90 backdrop-blur-2xl border-white/15 text-[#F8F5F0]'
                : 'bg-white/85 backdrop-blur-2xl border-white/85 text-[#2D2424]'
            }`}
          >
            <div className="md:hidden w-12 h-1.5 rounded-full bg-current/20 mx-auto mb-3" />

            <div className="flex items-start justify-between gap-3 pb-4 border-b border-current/10">
              <div>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider ${
                    isDark ? 'text-amber-300' : 'text-amber-800'
                  }`}
                >
                  <PawIcon className="w-3 h-3" />
                  Daily Activity Log
                </span>
                <h3 className="text-base sm:text-lg font-extrabold mt-0.5">
                  {selectedDayDetails.heading}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDateKey(null)}
                aria-label="Close day details"
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-white/10 border-white/15 hover:bg-white/20'
                    : 'bg-white/75 border-black/10 hover:bg-white'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 my-4">
              <div
                className={`p-2.5 rounded-2xl border text-center ${
                  isDark
                    ? 'bg-amber-400/10 border-amber-400/20'
                    : 'bg-amber-500/10 border-amber-500/25'
                }`}
              >
                <div className="text-lg font-extrabold">{selectedDayDetails.mainMealCount}</div>
                <div className={`text-[11px] font-semibold ${mutedTextClass}`}>Main Meals</div>
              </div>
              <div
                className={`p-2.5 rounded-2xl border text-center ${
                  isDark ? 'bg-sky-400/10 border-sky-400/20' : 'bg-sky-500/10 border-sky-500/25'
                }`}
              >
                <div className="text-lg font-extrabold">{selectedDayDetails.snackDrinkCount}</div>
                <div className={`text-[11px] font-semibold ${mutedTextClass}`}>Snack/Drink</div>
              </div>
              <div
                className={`p-2.5 rounded-2xl border text-center ${
                  isDark
                    ? 'bg-emerald-400/10 border-emerald-400/20'
                    : 'bg-emerald-500/10 border-emerald-500/25'
                }`}
              >
                <div className="text-lg font-extrabold">{selectedDayDetails.workoutCount}</div>
                <div className={`text-[11px] font-semibold ${mutedTextClass}`}>Workouts</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {selectedDayDetails.items.length === 0 ? (
                <div
                  className={`py-8 px-4 rounded-2xl border border-dashed text-center text-xs ${
                    isDark
                      ? 'border-white/15 text-slate-400'
                      : 'border-[#2D2424]/20 text-[#2D2424]/60'
                  }`}
                >
                  Nothing logged on this date yet. Add an entry below!
                </div>
              ) : (
                selectedDayDetails.items.map((entry) => {
                  const meta = getCategoryMeta(entry.category);
                  const Icon = meta.icon;

                  return (
                    <div key={entry.id} className="space-y-1.5">
                      {entry.gapLabel && (
                        <div className="flex items-center gap-2 px-2">
                          <div className="h-px flex-1 bg-amber-500/25" />
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                              isDark
                                ? 'bg-amber-400/10 text-amber-300 border-amber-400/25'
                                : 'bg-amber-500/15 text-amber-950 border-amber-500/30'
                            }`}
                          >
                            {entry.gapLabel}
                          </span>
                          <div className="h-px flex-1 bg-amber-500/25" />
                        </div>
                      )}

                      <div
                        className={`flex items-center justify-between gap-2.5 p-3 rounded-2xl border ${glassSubCardClass}`}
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
                          className={`p-1.5 rounded-xl transition-colors cursor-pointer ${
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
                })
              )}
            </div>

            <form
              onSubmit={handleAddPastEntryInDrawer}
              className="mt-4 pt-4 border-t border-current/10 space-y-2.5"
            >
              <div className="text-xs font-bold">Add Log to {selectedDayDetails.dateKey}</div>
              <div className="grid grid-cols-3 gap-1.5">
                {Object.values(CATEGORIES).map((cat) => {
                  const active = drawerCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setDrawerCategory(cat.id)}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer truncate ${
                        active
                          ? isDark
                            ? cat.pillActiveDark
                            : cat.pillActiveLight
                          : isDark
                          ? 'bg-white/5 border-white/10 text-slate-300'
                          : 'bg-white/65 border-black/10 text-[#2D2424]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={drawerTitle}
                  onChange={(e) => setDrawerTitle(e.target.value)}
                  placeholder={getCategoryMeta(drawerCategory).defaultTitle}
                  className={`flex-1 min-w-0 px-3 py-2 rounded-xl text-xs border outline-none ${
                    isDark
                      ? 'bg-white/10 border-white/15 text-white placeholder:text-slate-400'
                      : 'bg-white/85 border-black/15 text-[#2D2424] placeholder:text-[#2D2424]/45'
                  }`}
                />
                <input
                  type="time"
                  value={drawerTimeStr}
                  onChange={(e) => setDrawerTimeStr(e.target.value)}
                  className={`px-2.5 py-2 rounded-xl text-xs font-semibold border outline-none ${
                    isDark
                      ? 'bg-white/10 border-white/15 text-white'
                      : 'bg-white/85 border-black/15 text-[#2D2424]'
                  }`}
                />
              </div>

              <button
                type="submit"
                className={`w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-98 ${
                  isDark
                    ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                    : 'bg-[#2D2424] text-white hover:bg-[#433636]'
                }`}
              >
                <Plus className="w-4 h-4" />
                Add Log to Date
              </button>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}
