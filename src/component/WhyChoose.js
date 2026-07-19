import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function WhyChoose() {
  const features = [
    {
      title: 'Real-world speaking practice',
      desc: 'Daily drills, roleplays, and personalized feedback to build confidence.',
    },
    {
      title: 'AI-powered pronunciation',
      desc: 'Instant corrections and 24/7 practice with advanced AI technology.',
    },
    {
      title: 'Lifetime access + updates',
      desc: '2026 curriculum with always-evolving content you can revisit forever.',
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-coral mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-balance">
            Why students choose this course over any other.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-[1.5rem] border border-border bg-cream p-8 shadow-card"
            >
              <div className="absolute -top-3 -left-3 rounded-full bg-coral p-2">
                <Check className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 mt-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
