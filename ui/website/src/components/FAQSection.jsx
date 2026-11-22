import { useState } from 'react';

const FAQSection = ({ faqs = [] }) => {
  const [openId, setOpenId] = useState(null);

  return (
    <section className="bg-muted/40 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground sm:text-4xl">
          Frequently asked questions
        </h2>
        
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={faq.question} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <button
                type="button"
                onClick={() => setOpenId(openId === idx ? null : idx)}
                aria-expanded={openId === idx}
                aria-controls={`faq-answer-${idx}`}
                className="flex min-h-11 w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-accent"
              >
                <span className="text-lg font-semibold text-foreground">{faq.question}</span>
                <span aria-hidden="true" className={`text-2xl text-primary transition-transform ${openId === idx ? 'rotate-45' : ''}`}>
                  +
                </span>
              </button>
              
              <div
                id={`faq-answer-${idx}`}
                hidden={openId !== idx}
                className="border-t border-border px-4 pb-4 pt-3"
              >
                <p className="leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
