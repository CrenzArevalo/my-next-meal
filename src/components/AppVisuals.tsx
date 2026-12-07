import type React from 'react';
import { Dumbbell } from 'lucide-react';

export function PawIcon({
  className = 'w-3.5 h-3.5',
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <ellipse cx="12" cy="15.5" rx="4.5" ry="3.8" />
      <circle cx="6.5" cy="10.5" r="2.1" />
      <circle cx="10.2" cy="7.5" r="2.1" />
      <circle cx="13.8" cy="7.5" r="2.1" />
      <circle cx="17.5" cy="10.5" r="2.1" />
    </svg>
  );
}

export function MovingPawprintsBackground({ isDark }: { isDark: boolean }) {
  const trails = [
    { id: 'trail-0', speed: '26s', delay: '0s', reverse: false },
    { id: 'trail-1', speed: '32s', delay: '-9s', reverse: true },
    { id: 'trail-2', speed: '28s', delay: '-4s', reverse: false },
    { id: 'trail-3', speed: '34s', delay: '-14s', reverse: true },
    { id: 'trail-4', speed: '29s', delay: '-7s', reverse: false },
    { id: 'trail-5', speed: '31s', delay: '-11s', reverse: true },
  ];

  const steps = Array.from({ length: 24 }, (_, idx) => idx);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-700"
      aria-hidden="true"
    >
      <style>{`
        @keyframes nekoPawWalkForward {
          0% { transform: translate3d(-240px, 0px, 0); }
          100% { transform: translate3d(0px, 0px, 0); }
        }
        @keyframes nekoPawWalkOffset {
          0% { transform: translate3d(0px, 0px, 0); }
          100% { transform: translate3d(-240px, 0px, 0); }
        }
      `}</style>

      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isDark
            ? 'bg-gradient-to-br from-[#0A0F1E] via-[#111936] to-[#1A1635]'
            : 'bg-gradient-to-br from-[#FCF8F0] via-[#F7EEDB] to-[#EFE2C6]'
        }`}
      />

      <div
        className={`absolute -top-24 left-1/4 w-[32rem] h-[32rem] rounded-full blur-3xl transition-colors duration-700 ${
          isDark ? 'bg-indigo-500/15' : 'bg-amber-300/30'
        }`}
      />
      <div
        className={`absolute bottom-0 right-1/4 w-[32rem] h-[28rem] rounded-full blur-3xl transition-colors duration-700 ${
          isDark ? 'bg-amber-400/10' : 'bg-yellow-300/25'
        }`}
      />

      <div className="absolute -inset-48 -rotate-[24deg] flex flex-col justify-between py-6">
        {trails.map((trail) => (
          <div
            key={trail.id}
            className="flex items-center whitespace-nowrap will-change-transform"
            style={{
              animation: `${
                trail.reverse ? 'nekoPawWalkOffset' : 'nekoPawWalkForward'
              } ${trail.speed} linear infinite`,
              animationDelay: trail.delay,
            }}
          >
            {steps.map((stepIdx) => {
              const isLeftPaw = stepIdx % 2 === 0;
              const pawColor = isDark
                ? isLeftPaw
                  ? '#FACC15'
                  : '#FBBF24'
                : isLeftPaw
                ? '#B45309'
                : '#A16207';

              return (
                <div
                  key={stepIdx}
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: '120px',
                    color: pawColor,
                    transform: isLeftPaw
                      ? 'translateY(-13px) rotate(76deg)'
                      : 'translateY(13px) rotate(104deg)',
                  }}
                >
                  <PawIcon
                    className={`w-14 h-14 transition-all duration-700 ${
                      isDark
                        ? 'opacity-45 drop-shadow-[0_0_8px_rgba(250,204,21,0.45)]'
                        : 'opacity-35'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MoodCatCompanion({
  hoursSinceLastFood,
  hasWorkoutToday,
  isDark,
}: {
  hoursSinceLastFood: number | null;
  hasWorkoutToday: boolean;
  isDark: boolean;
}) {
  let mood: 'happy' | 'peeking' | 'hungry' = 'happy';
  let statusText = 'Purring & full';

  if (hoursSinceLastFood === null) {
    mood = 'peeking';
    statusText = 'Ready for first meal';
  } else if (hoursSinceLastFood >= 5) {
    mood = 'hungry';
    statusText = 'Tummy rumbling!';
  } else if (hoursSinceLastFood >= 3) {
    mood = 'peeking';
    statusText = 'Getting snackish...';
  }

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative w-20 h-16 -mt-8 -ml-1 drop-shadow-md transition-transform duration-300 hover:scale-105">
        <svg viewBox="0 0 110 92" className="w-full h-full overflow-visible">
          {mood === 'happy' && (
            <g className="animate-bounce">
              <path
                d="M88 18 C88 13, 95 13, 95 18 C95 13, 102 13, 102 18 C102 24, 95 29, 95 29 C95 29, 88 24, 88 18 Z"
                fill="#FB7185"
              />
            </g>
          )}

          {mood === 'peeking' && (
            <text
              x="86"
              y="22"
              fill={isDark ? '#FDE68A' : '#B45309'}
              fontSize="16"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              ?
            </text>
          )}

          <path
            d="M24 38 L18 10 L44 26 Z"
            fill={isDark ? '#F1F5F9' : '#FFFBF5'}
            stroke={isDark ? '#CBD5E1' : '#E7D5C0'}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M26 34 L22 16 L39 27 Z" fill="#FDA4AF" opacity="0.75" />

          <path
            d="M86 38 L92 10 L66 26 Z"
            fill={isDark ? '#CBD5E1' : '#F2C6A0'}
            stroke={isDark ? '#CBD5E1' : '#E7D5C0'}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M84 34 L88 16 L71 27 Z" fill="#FDA4AF" opacity="0.75" />

          <ellipse
            cx="55"
            cy="52"
            rx="36"
            ry="29"
            fill={isDark ? '#F1F5F9' : '#FFFBF5'}
            stroke={isDark ? '#CBD5E1' : '#E7D5C0'}
            strokeWidth="2"
          />

          <path
            d="M65 25 C78 27, 87 36, 88 47 C77 46, 68 38, 65 25 Z"
            fill={isDark ? '#94A3B8' : '#E6A57E'}
            opacity="0.8"
          />

          {hasWorkoutToday && (
            <g>
              <path d="M22 38 Q55 32 88 38 L86 45 Q55 39 24 45 Z" fill="#EF4444" />
              <path
                d="M23 41 Q55 35 87 41"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </g>
          )}

          {mood === 'happy' && (
            <g>
              <path
                d="M35 51 Q41 44 47 51"
                fill="none"
                stroke="#2D2424"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M63 51 Q69 44 75 51"
                fill="none"
                stroke="#2D2424"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <ellipse cx="33" cy="58" rx="6" ry="3.5" fill="#FB7185" opacity="0.55" />
              <ellipse cx="77" cy="58" rx="6" ry="3.5" fill="#FB7185" opacity="0.55" />
              <path
                d="M49 58 Q52 62 55 58 Q58 62 61 58"
                fill="none"
                stroke="#2D2424"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          )}

          {mood === 'peeking' && (
            <g>
              <circle cx="41" cy="51" r="5.5" fill="#2D2424" />
              <circle cx="42.5" cy="49.2" r="2" fill="#FFFFFF" />
              <circle cx="69" cy="51" r="5.5" fill="#2D2424" />
              <circle cx="70.5" cy="49.2" r="2" fill="#FFFFFF" />
              <ellipse cx="32" cy="58" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.5" />
              <ellipse cx="78" cy="58" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.5" />
              <circle cx="55" cy="60" r="2.5" fill="#FB7185" />
            </g>
          )}

          {mood === 'hungry' && (
            <g>
              <circle cx="41" cy="51" r="6.5" fill="#2D2424" />
              <circle cx="43" cy="48.5" r="2.5" fill="#FFFFFF" />
              <circle cx="39" cy="53.5" r="1.3" fill="#93C5FD" />

              <circle cx="69" cy="51" r="6.5" fill="#2D2424" />
              <circle cx="71" cy="48.5" r="2.5" fill="#FFFFFF" />
              <circle cx="67" cy="53.5" r="1.3" fill="#93C5FD" />

              <path
                d="M48 61 Q51.5 58 55 61 Q58.5 64 62 61"
                fill="none"
                stroke="#2D2424"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              <g transform="translate(31, 68)">
                <path
                  d="M4 6 L44 6 L39 18 C38 20, 10 20, 9 18 Z"
                  fill="#F59E0B"
                  stroke="#B45309"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="24"
                  cy="6"
                  rx="20"
                  ry="3.5"
                  fill="#FEF3C7"
                  stroke="#B45309"
                  strokeWidth="1.2"
                />
              </g>
            </g>
          )}

          <polygon points="53,54 57,54 55,57" fill="#F472B6" />

          {mood !== 'hungry' && (
            <g>
              <ellipse
                cx="34"
                cy="79"
                rx="8"
                ry="5"
                fill={isDark ? '#F1F5F9' : '#FFFBF5'}
                stroke={isDark ? '#CBD5E1' : '#E7D5C0'}
                strokeWidth="1.8"
              />
              <ellipse
                cx="76"
                cy="79"
                rx="8"
                ry="5"
                fill={isDark ? '#F1F5F9' : '#FFFBF5'}
                stroke={isDark ? '#CBD5E1' : '#E7D5C0'}
                strokeWidth="1.8"
              />
            </g>
          )}
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 -mt-2">
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-colors ${
            isDark
              ? 'bg-white/10 text-amber-200 border-white/15'
              : 'bg-white/65 text-[#2D2424] border-white/80'
          }`}
        >
          <PawIcon className="w-3 h-3 text-amber-500" />
          {statusText}
        </span>

        {hasWorkoutToday && (
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
              isDark
                ? 'bg-emerald-400/20 text-emerald-200 border-emerald-400/35'
                : 'bg-emerald-500/20 text-emerald-950 border-emerald-500/40'
            }`}
            title="Workout logged today!"
          >
            <Dumbbell className="w-3 h-3" />
            Gym Kitty
          </span>
        )}
      </div>
    </div>
  );
}

export function FastingProgressRing({
  elapsedHours,
  targetHours,
  isDark,
  children,
}: {
  elapsedHours: number | null;
  targetHours: number;
  isDark: boolean;
  children: React.ReactNode;
}) {
  const size = 216;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress =
    elapsedHours === null ? 0 : Math.min(1, Math.max(0, elapsedHours / targetHours));
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative flex items-center justify-center my-2">
      <svg width={size} height={size} className="-rotate-90 drop-shadow-sm">
        <defs>
          <linearGradient id="ringGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="55%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
          <linearGradient id="ringGradDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(45,36,36,0.09)'}
          strokeWidth={strokeWidth}
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isDark ? 'url(#ringGradDark)' : 'url(#ringGradLight)'}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-700 ease-out"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
        {children}
      </div>
    </div>
  );
}
