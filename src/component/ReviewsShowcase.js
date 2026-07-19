import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function ReviewsShowcase() {
  return (
    <section id="reviews" className="py-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-coral mb-4">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold">Loved by thousands of students</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="offset-border rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-white p-4 sm:p-8 shadow-card"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { name: 'Animesh Lodhi', text: '"I became a bit emotional after completing the last episode... worth it. 🙏"' },
              { name: 'Sudhanshu Singh', text: '"22 years ka life ek taraf, this course teaching ek taraf."' },
              { name: 'Shivam Singh', text: '"Outstanding, you nailed it, what a superb course."' },
              { name: 'Gaurav Chaudhari', text: '"Literally loved it. The Guaranteed Action Book part is superb."' },
              { name: 'Nilesh Baria', text: '"You explained it so clearly, passionately, and with real-life examples."' },
              { name: 'Manoj Sarjine', text: '"Really different than what is on the internet. Will surely preach to others."' },
              { name: 'Anuj Singh', text: '"This course drastically changed my life — I deleted 60 useless apps."' },
              { name: 'Naveen Kumar', text: '"My productivity increased after seeing module 1. You diagnose and dissect elegantly."' },
              { name: 'Ashutosh', text: '"Iska price ₹299 hai, par mere liye iski value Infinity hai."' },
            ].map((review, i) => (
              <div key={i} className="bg-cream rounded-xl p-4 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-full bg-coral/20 flex items-center justify-center text-coral font-bold text-xs">
                    {review.name[0]}
                  </div>
                  <span className="font-bold text-sm">{review.name}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{review.text}</p>
                <div className="flex gap-0.5 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-gold text-gold" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
