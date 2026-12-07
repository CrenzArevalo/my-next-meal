import { useEffect, useState } from 'react';
import { AppView } from './AppView';
import { useAppController } from './hooks/useAppController';

export default function App() {
  const controller = useAppController();
  const isShieldTriggered = useScreenPrivacyShield();

  return (
    <div className="select-none">
      <AppView controller={controller} />
      <PrivacyWatermarkOverlay
        userEmail={controller.user?.email ?? null}
        timestamp={controller.manilaDigitalClock}
        isDark={controller.isDark}
        boosted={isShieldTriggered}
      />
    </div>
  );
}

// ============================================================================
// PRIVACY WATERMARK & CAPTURE DETERRENT SHIELD
// ============================================================================

function useScreenPrivacyShield() {
  const [isShieldTriggered, setIsShieldTriggered] = useState(false);

  useEffect(() => {
    const triggerShield = () => setIsShieldTriggered(true);
    const releaseShield = () => setIsShieldTriggered(false);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerShield();
      } else {
        releaseShield();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      // Catch PrintScreen or Windows/Mac screenshot shortcuts
      if (
        e.key === 'PrintScreen' ||
        ((e.metaKey || e.ctrlKey) && e.shiftKey && ['3', '4', '5', 's', 'S'].includes(e.key))
      ) {
        triggerShield();
        // Keep boosted shield visible for 3 seconds so rapid screenshots catch the watermark
        window.setTimeout(releaseShield, 3000);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Block Ctrl/Cmd + P (Print) and Ctrl/Cmd + S (Save Page)
      if ((e.ctrlKey || e.metaKey) && ['p', 'P', 's', 'S'].includes(e.key)) {
        e.preventDefault();
        triggerShield();
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    window.addEventListener('blur', triggerShield);
    window.addEventListener('focus', releaseShield);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('blur', triggerShield);
      window.removeEventListener('focus', releaseShield);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);

  return isShieldTriggered;
}

function PrivacyWatermarkOverlay({
  userEmail,
  timestamp,
  isDark,
  boosted,
}: {
  userEmail: string | null;
  timestamp: string;
  isDark: boolean;
  boosted: boolean;
}) {
  const label = `${userEmail || 'GUEST SESSION'} • ${timestamp} • MY NEXT MEAL`;
  const tiles = Array.from({ length: 18 });

  return (
    <>
      {/* Hide entire UI if someone tries to Print / Save as PDF */}
      <style>{`
        @media print {
          body * { display: none !important; }
          body::after {
            content: "Printing and exporting this page is disabled.";
            display: block;
            padding: 2rem;
            font-family: sans-serif;
            font-size: 1.25rem;
          }
        }
      `}</style>

      {/* Full-viewport diagonal watermark (subtle normally, bold when focus is lost) */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[9999] pointer-events-none select-none overflow-hidden transition-all duration-200 ${
          boosted
            ? isDark
              ? 'bg-black/60 backdrop-blur-md'
              : 'bg-white/65 backdrop-blur-md'
            : ''
        }`}
      >
        <div className="w-[160%] h-[160%] -ml-[30%] -mt-[30%] flex flex-wrap items-center justify-center gap-x-16 gap-y-20 -rotate-24">
          {tiles.map((_, idx) => (
            <span
              key={idx}
              className={`font-mono font-bold tracking-widest uppercase whitespace-nowrap transition-opacity duration-200 ${
                boosted
                  ? isDark
                    ? 'text-amber-300/80 text-sm sm:text-base'
                    : 'text-rose-700/80 text-sm sm:text-base'
                  : isDark
                  ? 'text-white/[0.045] text-xs'
                  : 'text-black/[0.045] text-xs'
              }`}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Center warning badge shown only when capture/focus-loss is triggered */}
        {boosted && (
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <div
              className={`px-5 py-3 rounded-2xl border shadow-2xl text-center ${
                isDark
                  ? 'bg-[#1A1618]/95 border-amber-400/40 text-[#F8F5F0]'
                  : 'bg-white/95 border-rose-300 text-[#2D2424]'
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-amber-500">
                Protected Session
              </p>
              <p className="text-sm font-medium mt-1">
                Click back inside the window to resume viewing
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}