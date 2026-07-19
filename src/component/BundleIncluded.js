import { Star } from 'lucide-react';

export default function BundleIncluded() {
  return (
    <section className="py-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
            <span className="inline-flex items-center gap-1 bg-coral text-white px-4 py-1 rounded-full font-black uppercase tracking-widest text-xs shadow-card">
              <Star className="h-4 w-4 fill-white" />
              Bonus
              <Star className="h-4 w-4 fill-white" />
            </span>
          </div>
          <div className="offset-border rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-white shadow-card">
            <img
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=500&fit=crop"
              alt="What is included in this bundle"
              className="w-full aspect-video object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="p-6 sm:p-8 text-center">
              <h3 className="text-2xl sm:text-3xl font-bold mb-2">What is included in this bundle?</h3>
              <p className="text-muted-foreground">Everything you need to master English speaking</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
