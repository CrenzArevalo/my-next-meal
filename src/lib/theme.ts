export function getGlassClasses(isDark: boolean) {
  const glassCardClass = isDark
    ? 'bg-slate-900/55 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/35 text-[#F8F5F0]'
    : 'bg-white/45 backdrop-blur-md border border-white/65 shadow-lg shadow-amber-950/5 text-[#2D2424]';

  const glassSubCardClass = isDark
    ? 'bg-white/5 border border-white/10 hover:bg-white/10'
    : 'bg-white/50 border border-white/65 hover:bg-white/75';

  const mutedTextClass = isDark ? 'text-slate-300/80' : 'text-[#2D2424]/70';

  return { glassCardClass, glassSubCardClass, mutedTextClass };
}
