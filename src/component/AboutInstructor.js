import { motion } from 'framer-motion';
import { Star, Users, Award, Clock } from 'lucide-react';

export default function AboutInstructor() {
  return (
    <section id="about" className="py-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="offset-border rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop"
                alt="Aleena Rais - English Coach"
                className="w-full aspect-[3/2] object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 bg-coral text-white px-4 py-2 rounded-full font-black uppercase tracking-widest text-xs shadow-card">
              Instructor / Aleena Rais
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-coral mb-4">
              Meet Your Coach
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold mb-6">
              Learn from India's most-loved <span className="text-coral">English coach</span>.
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
              Aleena Rais has helped thousands of students break through the fear of speaking English. 
              With her warm, practical approach, you'll gain the confidence to express yourself clearly 
              and connect with the world. Her proven methods transform beginners into fluent speakers.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Users, value: '10K+', label: 'Students' },
                { icon: Award, value: '8 Yrs', label: 'Experience' },
                { icon: Star, value: '500K+', label: 'Followers' },
                { icon: Clock, value: '4.9★', label: 'Rating' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
                  <stat.icon className="h-8 w-8 text-coral" />
                  <div>
                    <div className="font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0ea5e9] via-[#22d3ee] to-[#0ea5e9] px-8 py-4 font-black uppercase tracking-wide text-[#020617] shadow-card ring-2 ring-white/90 hover:-translate-y-0.5 transition-transform"
            >
              Start Learning Now
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
