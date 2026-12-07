import type { AppController } from './hooks/useAppController';
import { MovingPawprintsBackground } from './components/AppVisuals';
import { Header } from './components/Header';
import { HeroCard } from './components/HeroCard';
import { QuickLogCard } from './components/QuickLogCard';
import { TimelineCard } from './components/TimelineCard';
import { CalendarCard } from './components/CalendarCard';
import { NotepadModal } from './components/NotepadModal';
import { DayDrawer } from './components/DayDrawer';
import { AuthModal } from './components/AuthModal';
import { Toast } from './components/Toast';

type AppViewProps = { controller: AppController };

export function AppView({ controller }: AppViewProps) {
  const { isDark } = controller;

  return (
    <div
      className={`min-h-screen relative transition-colors duration-500 selection:bg-amber-400/30 ${
        isDark ? 'text-[#F8F5F0]' : 'text-[#2D2424]'
      }`}
    >
      {/* Animated Moving Cat Pawprints Background */}
      <MovingPawprintsBackground isDark={isDark} />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-28 md:pb-10">
        {/* TOP HEADER BAR — ORIGINAL 3-PART PLACEMENT RESTORED */}
        <Header controller={controller} />

        {/* DESKTOP 2-COLUMN BENTO GRID (38% LEFT / 62% RIGHT) */}
        <main className="flex flex-col lg:flex-row gap-6 items-start">
          {/* LEFT COLUMN (38% width on desktop) */}
          <section className="w-full lg:w-[38%] flex flex-col gap-5">
            {/* A) HERO "LAST ATE" CARD */}
            <HeroCard controller={controller} />

            {/* B) 6-CATEGORY 1-TAP QUICK LOG BAR */}
            <QuickLogCard controller={controller} />

            {/* C) TODAY'S TIMELINE STRIP */}
            <TimelineCard controller={controller} />
          </section>

          {/* RIGHT COLUMN (62% width on desktop): Monthly Calendar Grid */}
          <CalendarCard controller={controller} />
        </main>
      </div>

      {/* NEON POP-UP DAILY DIARY NOTEPAD */}
      <NotepadModal controller={controller} />

      {/* DAY-DETAIL SLIDE-OVER DRAWER */}
      <DayDrawer controller={controller} />

      {/* SUPABASE CLOUD SYNC AUTH MODAL */}
      <AuthModal controller={controller} />

      {/* FLOATING TOAST FEEDBACK */}
      <Toast controller={controller} />
    </div>
  );
}
