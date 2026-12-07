import { X, Cloud } from 'lucide-react';
import type { AppController } from '../hooks/useAppController';

type ControllerProps = { controller: AppController };

export function AuthModal({ controller }: ControllerProps) {
  const { authEmail, authError, authLoading, authModal, authPassword, handleAuthSubmit, isDark, mutedTextClass, setAuthEmail, setAuthError, setAuthModal, setAuthPassword } = controller;
  return (
    <>
      {authModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setAuthModal((prev) => ({ ...prev, open: false }))}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Cloud Account Sync"
            className={`relative z-10 w-full max-w-md rounded-3xl border p-6 shadow-2xl transition-all ${
              isDark
                ? 'bg-slate-900/95 border-white/15 text-[#F8F5F0]'
                : 'bg-white/95 border-white text-[#2D2424]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-500">
                  <Cloud className="w-3.5 h-3.5" />
                  PawPrint Cloud Sync
                </span>
                <h3 className="text-lg font-extrabold mt-0.5">
                  {authModal.mode === 'signin'
                    ? 'Sign In to My Next Meal'
                    : 'Create Cloud Account'}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setAuthModal((prev) => ({ ...prev, open: false }))}
                aria-label="Close sign in dialog"
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-white/10 border-white/15 hover:bg-white/20'
                    : 'bg-white/75 border-black/10 hover:bg-white'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                    isDark
                      ? 'bg-white/10 border-white/15 text-white placeholder:text-slate-400 focus:border-amber-400'
                      : 'bg-white border-black/15 text-[#2D2424] placeholder:text-[#2D2424]/45 focus:border-amber-500'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                    isDark
                      ? 'bg-white/10 border-white/15 text-white placeholder:text-slate-400 focus:border-amber-400'
                      : 'bg-white border-black/15 text-[#2D2424] placeholder:text-[#2D2424]/45 focus:border-amber-500'
                  }`}
                />
              </div>

              {authError && (
                <div className="px-3 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 text-xs font-semibold">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className={`w-full py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer disabled:opacity-60 ${
                  isDark
                    ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                    : 'bg-[#2D2424] text-white hover:bg-[#433636]'
                }`}
              >
                {authLoading
                  ? 'Please wait...'
                  : authModal.mode === 'signin'
                  ? 'Sign In & Sync'
                  : 'Sign Up & Sync'}
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-current/10 flex items-center justify-between text-xs">
              <span className={mutedTextClass}>
                {authModal.mode === 'signin' ? 'Need an account?' : 'Already have an account?'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setAuthError(null);
                  setAuthModal((prev) => ({
                    ...prev,
                    mode: prev.mode === 'signin' ? 'signup' : 'signin',
                  }));
                }}
                className="font-extrabold text-amber-500 hover:underline cursor-pointer"
              >
                {authModal.mode === 'signin' ? 'Sign Up' : 'Sign In'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
