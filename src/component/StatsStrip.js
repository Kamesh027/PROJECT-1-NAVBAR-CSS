import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedNumber({ target, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const end = parseInt(target.replace(/[^0-9]/g, ''), 10);
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += Math.max(1, Math.floor(end / steps));
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      setCount(current);
    }, stepTime);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

export default function StatsStrip() {
  const stats = [
    { value: '10000', label: 'Students', suffix: '+' },
    { value: '100', label: 'Video Lessons', suffix: '+' },
    { value: '4.9', label: 'Rating', suffix: '★' },
    { value: '24/7', label: 'Community', suffix: '' },
  ];

  return (
    <section className="py-16 bg-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl font-black text-coral mb-2">
                {stat.value === '24/7' ? '24/7' : <AnimatedNumber target={stat.value} suffix={stat.suffix} />}
              </div>
              <div className="text-xs sm:text-sm uppercase tracking-widest text-muted-foreground font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
