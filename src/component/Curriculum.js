import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const modules = [
  {
    num: '01',
    title: 'Why to Focus?',
    subtitle: 'FIRST WE WILL BOOST YOUR WILL POWER',
    body: 'Discover the power of focused learning and build unshakable willpower through our proven methodology.',
    bullets: [
      '7 Will Power Boosting Reasons',
      '5 Areas of Success',
      '6 Life Assets & Actual Hierarchy',
      'Productivity Equation',
      'Topmost Skill in Modern Economy',
    ],
  },
  {
    num: '02',
    title: 'What is Focus?',
    subtitle: 'THE VEDIC PSYCHOLOGY',
    body: 'Understand the science behind focus, procrastination, and attention through ancient wisdom combined with modern psychology.',
    bullets: [
      'Understanding Mind: The Source',
      'Understanding Procrastination: तमस',
      'Understanding Active Attention: रजस',
      'Understanding Laser Focus: सत्व',
      'The Secret Skill Beyond Focus',
    ],
  },
  {
    num: '03',
    title: 'How to Laser Focus?',
    subtitle: 'THE GUARANTEED ACTION PLAN',
    body: 'A complete action plan with daily habits, environment design, and challenge sheets for sustained focus.',
    bullets: [
      'Coming out of Procrastination',
      'Pushing for Active Attention',
      'Building Laser Focus: 5-Sheet Action Book',
      '6 Secret Habits for Natural Focus',
      '108-Day Focus Challenge Sheet',
    ],
  },
  {
    num: '★',
    title: 'Bonus Materials',
    subtitle: 'EVERYTHING YOU NEED TO TAKE ACTION',
    body: 'Exclusive bonus materials to supercharge your learning journey and ensure lasting results.',
    bullets: [
      'Guaranteed Action Plan',
      'Daily Laser Focus Checklist',
      'Personal Workbook Template',
      '108-Day Focus Challenge',
      'Mobile-Detox Protocol',
    ],
  },
];

export default function Curriculum() {
  return (
    <section id="curriculum" className="py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-coral mb-4">
            Curriculum
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold">A complete roadmap to fluent English.</h2>
        </div>

        <div className="relative">
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-coral/30"></div>
          <div className="space-y-12">
            {modules.map((mod, i) => (
              <motion.div
                key={mod.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-16 sm:pl-24"
              >
                <div className="absolute left-2 sm:left-6 top-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-coral text-white flex items-center justify-center font-black text-lg sm:text-xl shadow-card">
                  {mod.num}
                </div>
                <div className="rounded-[1.5rem] border border-border bg-cream p-6 sm:p-8 shadow-card">
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">{mod.title}</h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-coral font-bold mb-3">{mod.subtitle}</p>
                  <p className="text-muted-foreground mb-4">{mod.body}</p>
                  <ul className="space-y-2">
                    {mod.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-sm">
                        <Check className="h-5 w-5 text-coral shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
