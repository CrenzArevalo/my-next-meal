import { useEffect } from 'react';
import type { SetState, ToastState } from '../types';

/** Hides the toast after a few seconds (a little longer when it carries an Undo button). */
export function useToastAutoDismiss(toast: ToastState | null, setToast: SetState<ToastState | null>) {
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), toast.deletedEntry ? 6000 : 3500);
    return () => window.clearTimeout(id);
  }, [toast, setToast]);
}
