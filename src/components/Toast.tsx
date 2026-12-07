import type { AppController } from '../hooks/useAppController';

type ControllerProps = { controller: AppController };

export function Toast({ controller }: ControllerProps) {
  const { handleUndoDelete, isDark, toast } = controller;
  return (
    <>
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-lg pointer-events-none">
          <div
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border shadow-xl backdrop-blur-xl text-xs font-bold ${
              isDark
                ? 'bg-slate-900/95 border-white/20 text-white'
                : 'bg-[#2D2424]/95 border-white/20 text-white'
            }`}
          >
            <span className="break-words">{toast.message}</span>
            {toast.deletedEntry && (
              <button
                type="button"
                onClick={handleUndoDelete}
                className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold hover:bg-amber-300 shrink-0 cursor-pointer"
              >
                Undo
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
