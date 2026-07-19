const CHECKOUT_URL = 'https://superprofile.bio/vp/english-speaking-course-321?checkout=true';

export default function PricingCard({ variant = 'default' }) {
  const isBlue = variant === 'blue';

  const bgCard = isBlue ? 'bg-[#020617]' : 'bg-black';
  const bgRibbonFrom = isBlue ? 'from-rose-500' : 'from-[#dc2626]';
  const bgRibbonVia = isBlue ? 'via-rose-400' : 'via-[#ef4444]';
  const bgRibbonTo = isBlue ? 'to-rose-500' : 'to-[#dc2626]';
  const textAccent = isBlue ? 'text-sky-400' : 'text-[#facc15]';
  const bgAccent = isBlue ? 'bg-sky-400' : 'bg-[#facc15]';
  const textAccentDark = isBlue ? 'text-[#0f172a]' : 'text-black';
  const borderAccent = isBlue ? 'border-sky-400' : 'border-[#facc15]';
  const warningBorder = isBlue ? 'border-rose-500/50' : 'border-[#dc2626]/50';
  const warningBg = isBlue ? 'bg-rose-500/15' : 'bg-[#dc2626]/15';
  const warningText = isBlue ? 'text-rose-400' : 'text-[#facc15]';
  const dropShadow = isBlue ? 'drop-shadow-[0_3px_0_rgba(34,211,238,0.8)]' : 'drop-shadow-[0_3px_0_rgba(220,38,38,0.8)]';

  return (
    <div className="relative w-full max-w-md">
      <div className={`absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl ${bgAccent}`}></div>
      <div className={`relative overflow-hidden rounded-2xl border-2 ${borderAccent} ${bgCard} shadow-card`}>
        <div className={`flex items-center justify-center gap-2 bg-gradient-to-r ${bgRibbonFrom} ${bgRibbonVia} ${bgRibbonTo} px-3 py-1.5 text-xs font-black uppercase tracking-[0.2em] ${textAccent}`}>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current"></span>
          Limited Time Offer
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current"></span>
        </div>

        <div className="relative flex flex-col items-center gap-3 px-6 py-6 text-center">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold uppercase tracking-widest text-white/60">Regular</span>
            <span className="relative text-2xl font-bold text-white/90">
              ₹1899
              <span className="absolute left-0 top-1/2 h-[3px] w-full -rotate-6 bg-[#dc2626]"></span>
            </span>
          </div>

          <div className="flex w-full items-center gap-2">
            <span className={`h-px flex-1 ${isBlue ? 'bg-gradient-to-r from-transparent to-sky-400/40' : 'bg-gradient-to-r from-transparent to-[#facc15]/40'}`}></span>
            <span className={`text-[10px] font-bold uppercase tracking-[0.3em] ${textAccent}`}>Today Only</span>
            <span className={`h-px flex-1 ${isBlue ? 'bg-gradient-to-l from-transparent to-sky-400/40' : 'bg-gradient-to-l from-transparent to-[#facc15]/40'}`}></span>
          </div>

          <div className="flex items-start gap-1">
            <span className={`mt-2 text-3xl font-black ${textAccent}`}>₹</span>
            <span className={`text-7xl font-black leading-none ${textAccent} ${dropShadow}`}>299</span>
          </div>
          <span className={`rounded-full ${bgAccent} px-2.5 py-0.5 text-xs font-black uppercase ${textAccentDark}`}>Save 84%</span>

          <div className={`mt-1 flex w-full items-center justify-center gap-2 rounded-lg border ${warningBorder} ${warningBg} px-3 py-2`}>
            <span className="animate-pulse text-base">⚠️</span>
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Price increases <span className={warningText}>anytime</span> — grab it now!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export { CHECKOUT_URL };
