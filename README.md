# My Next Meal — Cozy Meal, Fasting & Fitness Tracker

A full-stack meal timing, intermittent fasting, workout logging, and daily diary web application built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Supabase** (with **Capacitor** Android support).

## Key Features

- **Real-Time Fasting & Meal Window Ring:** Live countdown ring (`4h`, `8h`, `12h`, `16h` targets) with automatic next-meal projections, live Manila digital clock, and reactive mood companion states.
- **PawPrint Activity & Meal Logging:** Categorized quick-logging for **Breakfast**, **Lunch**, **Brunch**, **Dinner**, **Snack or Drinks**, and **Workout**, complete with chronological daily timelines, inter-entry time gaps, and undo support.
- **Interactive Monthly Calendar & Day Drawer:** Visual monthly overview with color-coded activity indicators, daily diary markers, and a slide-over drawer for inspecting or adding backdated entries.
- **Daily Neko Diary:** Date-keyed daily notes modal with automatic midnight rollover and per-user persistence.
- **Daylight & Midnight Themes:** Toggleable warm Daylight and dark Midnight visual themes.

## Architecture & Engineering Highlights

- **Modular Controller / View Refactor:** Separated business logic, state management, and Supabase synchronization into dedicated hooks (`useAppController`, `useAuth`, `useCloudSync`, `useDiary`, `useLogMetrics`, `useNow`) and focused UI components (`HeroCard`, `CalendarCard`, `TimelineCard`, `QuickLogCard`, `DayDrawer`, `NotepadModal`, `AuthModal`).
- **Direct Supabase Cloud Persistence & RLS:**
  - Replaced background state-sync effects with direct, action-triggered writes (`insert` / `delete`) to `public.activity_logs` and `public.daily_diaries` to eliminate sign-in/sign-out race conditions.
  - Enforced **Row Level Security (RLS)** policies (`auth.uid() = user_id`) so each authenticated user's timestamps, logs, and diary entries persist securely across sessions and devices.
  - Added descriptive cloud error diagnostics and auth-guarded actions (`requireCloudSync`).
- **Session Privacy & Capture Deterrent Shield:**
  - **Dynamic User Watermark Overlay:** Renders a subtle, non-interactive diagonal watermark stamped with the signed-in user's email and live timestamp.
  - **Focus-Loss & PrintScreen Blur Shield:** Automatically blurs the viewport and boosts watermark visibility when the window loses focus (`blur` / `visibilitychange`), detects screenshot shortcuts (`PrintScreen`), blocks `Ctrl/Cmd + P` and `Ctrl/Cmd + S`, and hides UI content in `@media print` stylesheets.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend & Auth:** Supabase (PostgreSQL, Auth, Row Level Security)
- **Mobile Packaging:** Capacitor (Android)
- **Hosting:** Vercel / GitHub

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env` file in the project root (excluded from Git via `.gitignore`):
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Initialize Supabase tables & RLS policies:**
   Run the SQL schema in `supabase/schema.sql` inside your Supabase SQL Editor to create `public.activity_logs`, `public.daily_diaries`, and their user-scoped RLS policies.

4. **Start the development server:**
   ```bash
   npm run dev
   ```