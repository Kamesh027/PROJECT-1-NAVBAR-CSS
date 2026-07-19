import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: 'Is this course beginner-friendly?',
    a: 'Yes — starts from absolute basics and progresses to advanced speaking.',
  },
  {
    q: 'How long do I have access?',
    a: 'Lifetime access, including all future updates.',
  },
  {
    q: 'Is there a certificate?',
    a: 'Yes, upon completion you receive a certificate.',
  },
  {
    q: 'Do I need any software?',
    a: 'Just a phone or laptop with internet.',
  },
  {
    q: 'Is there a refund policy?',
    a: '7-day money-back guarantee if not satisfied.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-8">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-coral mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold">Frequently asked questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-[1rem] border border-border bg-cream overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left font-bold text-foreground hover:bg-cream/80 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-base sm:text-lg pr-4">{faq.q}</span>
                {openIndex === i ? (
                  <ChevronUp className="h-5 w-5 text-coral shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-coral shrink-0" />
                )}
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 text-muted-foreground leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
