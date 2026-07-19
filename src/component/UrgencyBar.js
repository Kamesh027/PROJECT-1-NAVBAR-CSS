import { useCountdown } from '../hooks/useCountdown';

export default function UrgencyBar() {
  const { mm, ss } = useCountdown(30, 'urgency_bar_start');

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[52px] sm:h-[64px] bg-black flex items-center justify-center">
      <p className="text-yellow-400 font-bold text-xs sm:text-base text-center px-4">
        🔥 Last Hour Offer • Grab ₹1899 course @ ₹299 — Hurry, price goes back up in{' '}
        <span className="bg-yellow-400 text-black font-black px-2 py-0.5 rounded inline-block">
          {mm}:{ss}
        </span>
      </p>
    </div>
  );
}
