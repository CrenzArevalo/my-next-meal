import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { toLocalDateKey } from '../lib/dateUtils';
import { PawIcon } from './AppVisuals';
import type { AppController } from '../hooks/useAppController';

type ControllerProps = { controller: AppController };

export function CalendarCard({ controller }: ControllerProps) {
  const { calendarCells, diaries, glassCardClass, isDark, monthSummary, mutedTextClass, requireCloudSync, selectedDateKey, setDrawerTitle, setSelectedDateKey, setViewMonthDate, todayKey, viewMonthDate } = controller;
  return (
    <section className="w-full lg:w-[62%]">
            <div className={`rounded-3xl p-4 sm:p-6 transition-all ${glassCardClass}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-amber-500" />
                    <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
                      {viewMonthDate.toLocaleDateString([], {
                        month: 'long',
                        year: 'numeric',
                      })}
                    </h2>
                  </div>
                  <p className={`text-xs mt-0.5 ${mutedTextClass}`}>
                    {monthSummary.meals} meals/snacks · {monthSummary.workouts} workouts logged ·
                    Tap any date for details
                  </p>
                </div>

                <div className="flex items-center gap-1.5 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() =>
                      setViewMonthDate(
                        (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                      )
                    }
                    aria-label="Previous month"
                    className={`p-2 rounded-xl border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-white/8 border-white/15 hover:bg-white/15'
                        : 'bg-white/60 border-white/80 hover:bg-white/90'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (!requireCloudSync()) return;
                      const d = new Date();
                      setViewMonthDate(new Date(d.getFullYear(), d.getMonth(), 1));
                      setSelectedDateKey(toLocalDateKey(d));
                    }}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      isDark
                        ? 'bg-white/8 border-white/15 hover:bg-white/15'
                        : 'bg-white/60 border-white/80 hover:bg-white/90'
                    }`}
                  >
                    Today
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setViewMonthDate(
                        (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                      )
                    }
                    aria-label="Next month"
                    className={`p-2 rounded-xl border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-white/8 border-white/15 hover:bg-white/15'
                        : 'bg-white/60 border-white/80 hover:bg-white/90'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Compact Color Dot Legend */}
              <div className="flex flex-wrap items-center gap-4 mb-4 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  Breakfast / Lunch / Brunch / Dinner
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                  Snack or Drinks
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Workout
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF10F0]" />
                  Daily Diary
                </span>
              </div>

              {/* 7-Column Weekday Header */}
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5 mb-2 text-center">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((dayName) => (
                  <div
                    key={dayName}
                    className={`text-[11px] font-bold uppercase tracking-wider py-1 ${mutedTextClass}`}
                  >
                    {dayName}
                  </div>
                ))}
              </div>

              {/* Monthly Calendar Grid */}
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
                {calendarCells.map((cell, idx) => {
                  if (!cell) {
                    return (
                      <div
                        key={`empty-${idx}`}
                        className="aspect-square sm:aspect-[1.08/1] rounded-2xl opacity-20"
                      />
                    );
                  }

                  const isToday = cell.dateKey === todayKey;
                  const isSelected = cell.dateKey === selectedDateKey;
                  const hasMainMeal = cell.items.some((i) =>
                    ['breakfast', 'lunch', 'brunch', 'dinner', 'meal'].includes(i.category)
                  );
                  const hasSnackDrink = cell.items.some((i) =>
                    ['snack_drink', 'snack', 'drink'].includes(i.category)
                  );
                  const hasWorkout = cell.items.some((i) => i.category === 'workout');
                  const hasDiary = Boolean(diaries[cell.dateKey]?.content?.trim());
                  const hasAny = cell.items.length > 0 || hasDiary;

                  return (
                    <button
                      key={cell.dateKey}
                      type="button"
                      onClick={() => {
                        if (!requireCloudSync()) return;
                        setSelectedDateKey(cell.dateKey);
                        setDrawerTitle('');
                      }}
                      className={`group relative aspect-square sm:aspect-[1.08/1] p-1.5 sm:p-2.5 rounded-2xl border flex flex-col justify-between text-left transition-all duration-200 cursor-pointer active:scale-95 hover:!bg-[#FF10F0] hover:!border-[#FF10F0] hover:!text-white hover:shadow-[0_0_20px_rgba(255,16,240,0.65)] hover:-translate-y-0.5 ${
                        isSelected
                          ? isDark
                            ? 'bg-amber-400/20 border-amber-300 ring-2 ring-amber-400/50'
                            : 'bg-amber-500/20 border-amber-500 ring-2 ring-amber-500/40'
                          : isToday
                          ? isDark
                            ? 'bg-white/15 border-amber-300/70 ring-1 ring-amber-300/40'
                            : 'bg-white/85 border-amber-500/80 ring-1 ring-amber-500/30 shadow-sm'
                          : isDark
                          ? 'bg-white/5 border-white/10'
                          : 'bg-white/50 border-white/70'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span
                          className={`text-xs sm:text-sm font-extrabold leading-none transition-colors group-hover:!text-white ${
                            isToday
                              ? isDark
                                ? 'text-amber-300'
                                : 'text-amber-800'
                              : ''
                          }`}
                        >
                          {cell.day}
                        </span>

                        {hasAny && (
                          <PawIcon
                            className={`w-3 h-3 transition-all group-hover:scale-110 group-hover:!text-white ${
                              hasWorkout
                                ? 'text-emerald-500'
                                : isDark
                                ? 'text-amber-300/80'
                                : 'text-amber-700/80'
                            }`}
                          />
                        )}
                      </div>

                      <div className="flex items-center justify-between w-full mt-auto">
                        <div className="flex items-center gap-1">
                          {hasMainMeal && (
                            <span
                              className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-500 group-hover:ring-1 group-hover:ring-white"
                              title="Main meal logged"
                            />
                          )}
                          {hasSnackDrink && (
                            <span
                              className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-sky-400 group-hover:ring-1 group-hover:ring-white"
                              title="Snack or drink logged"
                            />
                          )}
                          {hasWorkout && (
                            <span
                              className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-500 group-hover:ring-1 group-hover:ring-white"
                              title="Workout logged"
                            />
                          )}
                          {hasDiary && (
                            <span
                              className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FF10F0] group-hover:ring-1 group-hover:ring-white"
                              title="Daily diary saved"
                            />
                          )}
                        </div>

                        {cell.items.length > 1 && (
                          <span
                            className={`hidden sm:inline text-[10px] font-bold transition-colors group-hover:!text-white ${mutedTextClass}`}
                          >
                            {cell.items.length}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
  );
}
