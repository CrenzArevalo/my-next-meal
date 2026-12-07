# Refactor notes — My Next Meal

This refactor is intended to reorganize the existing source code without redesigning the website or changing its data flow.

## Main source layout

- `src/App.tsx` — application entry component.
- `src/AppView.tsx` — assembles the existing screen and modal components.
- `src/hooks/useAppController.ts` — contains the original application state, effects, Supabase operations, calculations, and event handlers.
- `src/components/` — the existing header, dashboard cards, calendar, diary, drawer, authentication modal, toast, and visual components.
- `src/constants.ts`, `src/types.ts`, `src/lib/dateUtils.ts` — shared constants, types, and date helpers.
- `src/lib/supabase.ts` — shared Supabase client and stale local-cache cleanup helper.
- `src/lib/database.types.ts` — compile-time TypeScript types based on `supabase/schema.sql`.

## Supabase behavior retained

The active app continues to use the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` variables. The Supabase client keeps persisted sessions, automatic token refresh, and URL session detection. The original session restoration, auth-state listener, sign-in, sign-up, sign-out, cloud loading, explicit log insert/delete, and diary save operations remain in the controller.

The app still starts with empty activity logs and clears the stale local activity/diary caches as before. The pre-existing alternative hooks in `src/hooks/` that implement local persistence or automatic cloud mirroring are not wired into the active app; they were left in place rather than changing the active data flow.

## Environment file

The ZIP intentionally does not include `.env`. Keep the `.env` file already in your local VS Code project. Do not replace it with `.env.example` or change its values for this refactor.

## Validation

The full source passed TypeScript project checking with `tsc -b`. A Vite production bundle could not be run in the Linux validation environment because the uploaded `node_modules` contains the Windows Rollup native binary. Reinstall dependencies on Windows with `npm install` if needed, then run `npm run build` and `npm run dev` in VS Code.
