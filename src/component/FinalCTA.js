import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { CHECKOUT_URL } from './PricingCard';
import PricingCard from './PricingCard';

export default function FinalCTA() {
  return (
    <section className="py-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0b1e3f] via-[#0f2b5c] to-[#020617] p-8 sm:p-16 text-center shadow-card"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>

          <div className="relative">
            <span className="inline-flex items-center gap-1 bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 px-4 py-1.5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-widest mb-6">
              <Sparkles className="h-4 w-4" />
              Last Chance · Today Only
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
              Start speaking{' '}
              <span className="text-cyan-400">confident English</span>
              <br />
              today.
            </h2>
            <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto mb-10">
              Join 10,000+ students already transforming their careers and lives with Aleena Rais.
            </p>

            <div className="flex flex-col items-center gap-6">
              <div className="w-full max-w-md">
                <PricingCard variant="blue" />
              </div>
              <a
                href={CHECKOUT_URL}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-[#f59e0b] via-[#facc15] to-[#f59e0b] px-8 py-4 font-black uppercase tracking-wide text-black shadow-[0_10px_30px_-8px_rgba(250,204,21,0.75)] ring-2 ring-black hover:-translate-y-0.5 hover:brightness-110 animate-jump"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
                <span className="relative flex items-center gap-2">
                  Enroll Now — ₹299
                  <ArrowRight className="h-5 w-5" />
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
