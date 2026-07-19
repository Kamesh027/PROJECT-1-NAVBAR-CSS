const marqueeItems = [
  'Naveen Kumar · MBBS Doctor — "दिमाग में छप गया 💯"',
  'Jayesh · Student — "Course was gripping like some Netflix series 🙌"',
  'Kishan Kumar · UPSC — "अब पक्का होगी पढ़ाई! #IAS2027"',
  'Tejas Pawar · Engineer — "Screen time घटकर 35 मिनट रह गया।"',
  'Hetvi Patel · Designer — "Procrastination 1 मिनट में काम।"',
  'Aditi Singh · Student — "Life changing decision. ❤️"',
  'Hardik Madan · Professional — "Just greaatttt!!! Grab it guys 🙂"',
];

export default function Testimonials() {
  const duplicated = [...marqueeItems, ...marqueeItems];

  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 mb-10">
        <div className="text-center">
          <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-coral mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold">What students say</h2>
        </div>
      </div>

      <div className="relative">
        <div className="flex animate-marquee gap-4 whitespace-nowrap">
          {duplicated.map((item, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-3 bg-white rounded-full border border-border px-5 py-3 shadow-sm"
            >
              <span className="text-coral text-xl">"</span>
              <span className="text-sm font-medium text-foreground">{item}</span>
            </div>
          ))}
        </div>
        <div className="flex animate-marquee gap-4 whitespace-nowrap mt-4" style={{ animationDirection: 'reverse' }}>
          {duplicated.map((item, i) => (
            <div
              key={`rev-${i}`}
              className="inline-flex items-center gap-3 bg-white rounded-full border border-border px-5 py-3 shadow-sm"
            >
              <span className="text-coral text-xl">"</span>
              <span className="text-sm font-medium text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
