import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PricingCard from './PricingCard';
import { CHECKOUT_URL } from './PricingCard';

export default function Hero() {
  const vimeoBase = 'https://player.vimeo.com/video/';
  const videoIds = ['1208657256', '1205923015'];
  const vimeoUrls = videoIds.map((id) => `${vimeoBase}${id}?share=copy&fl=sv&fe=ci&autoplay=1&muted=1&loop=1`);

  return (
    <section className="relative px-4 pb-14 pt-36 sm:px-8 sm:pt-40 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-coral/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-gold/20 rounded-full blur-3xl -translate-x-1/3 pointer-events-none"></div>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-coral"
        >
          Exclusive Masterclass · 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black leading-none tracking-tight"
        >
          English Speaking Course by <br />
          Aleena Rais{' '}
          <span className="underline-gold">Fluently</span> <br />
          2026 Updated
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed"
        >
          Confidence, clarity, and real-world fluency — taught by India's most-loved English coach. Join{' '}
          <span className="font-bold text-foreground">10,000+ students</span> already speaking English boldly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-4xl offset-border rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&h=800&fit=crop"
            alt="English Speaking Course Hero Banner"
            className="w-full aspect-[3/2] object-cover"
            fetchPriority="high"
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-coral uppercase tracking-widest text-sm sm:text-base font-bold"
        >
          Course Proof of English Speaking Course by Aleena Rais 2026 Updated
        </motion.h2>

        <div className="w-full max-w-4xl grid gap-6 sm:grid-cols-2">
          {vimeoUrls.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              className="offset-border rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden"
            >
              <div className="aspect-video bg-black">
                <iframe
                  src={src}
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  allowFullScreen
                  className="h-full w-full"
                  title={`Course preview ${i + 1}`}
                ></iframe>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="w-full max-w-md"
        >
          <PricingCard />
        </motion.div>

        <motion.a
          href={CHECKOUT_URL}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-[#f59e0b] via-[#facc15] to-[#f59e0b] px-8 py-4 font-black uppercase tracking-wide text-black shadow-[0_10px_30px_-8px_rgba(250,204,21,0.75)] ring-2 ring-black hover:-translate-y-0.5 hover:brightness-110 animate-jump"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
          <span className="relative flex items-center gap-2">
            Enroll Now — ₹299
            <ArrowRight className="h-5 w-5" />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
