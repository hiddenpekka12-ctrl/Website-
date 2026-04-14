import { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { FAQ } from '../types';

export default function FAQSection() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('faqs')
      .select('*')
      .order('display_order')
      .then(({ data }) => {
        if (data) setFaqs(data);
      });
  }, []);

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-tag">FAQs</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-sage-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500 leading-relaxed">
              Have questions? We have answers. If you don't find what you're looking for, reach out to us directly.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map(faq => (
              <div
                key={faq.faq_id}
                className="border border-cream-200 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === faq.faq_id ? null : faq.faq_id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-cream-50 transition-colors duration-200"
                  aria-expanded={open === faq.faq_id}
                >
                  <span className="font-sans font-medium text-sage-900 text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-sage-100 flex items-center justify-center">
                    {open === faq.faq_id ? (
                      <Minus className="w-3.5 h-3.5 text-sage-600" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-sage-600" />
                    )}
                  </span>
                </button>
                {open === faq.faq_id && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
