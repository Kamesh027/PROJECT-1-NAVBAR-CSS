import { useCountdown } from '../hooks/useCountdown';
import PricingCard from './PricingCard';
import { CHECKOUT_URL } from './PricingCard';

export default function Pricing() {
  const { mm, ss } = useCountdown(29, 'pricing_countdown');

  return (
    <section id="pricing" className="py-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-coral mb-4">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold">Get instant access today</h2>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="w-full max-w-md">
            <PricingCard />
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-black text-yellow-400 rounded-full px-4 py-2 text-sm font-bold mb-4">
              <span className="animate-pulse">🔥</span>
              Offer ends in{' '}
              <span className="bg-yellow-400 text-black font-black px-2 py-0.5 rounded">
                {mm}:{ss}
              </span>
            </div>
            <br />
            <a
              href={CHECKOUT_URL}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-[#f59e0b] via-[#facc15] to-[#f59e0b] px-8 py-4 font-black uppercase tracking-wide text-black shadow-[0_10px_30px_-8px_rgba(250,204,21,0.75)] ring-2 ring-black hover:-translate-y-0.5 hover:brightness-110 animate-jump"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
              <span className="relative">Enroll Now — ₹299</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
