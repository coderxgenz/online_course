"use client";
import { useState } from "react";

export default function FAQAccordionClient({ faqs }) {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <section className="max-w-4xl mx-auto px-6 py-16 md:py-24">
      <div className="text-center mb-12">
        <span className="text-gold font-semibold uppercase text-sm">Got Questions?</span>
        <h3 className="font-serif text-3xl md:text-4xl font-bold mt-1">Frequently Asked Questions</h3>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={faq.id} className="bg-white/80 border border-dark/5 rounded-2xl overflow-hidden transition-all">
            <button
              onClick={() => setActiveFaq(activeFaq === index ? null : index)}
              className="w-full p-6 text-left font-semibold text-dark flex justify-between items-center focus:outline-none hover:bg-dark/5 transition"
            >
              <span>{faq.question}</span>
              <i className={`fas ${activeFaq === index ? "fa-minus" : "fa-plus"} text-gold transition-transform`}></i>
            </button>
            {activeFaq === index && (
              <div className="px-6 pb-6 text-sm text-dark/70 leading-relaxed border-t border-dark/5 pt-4">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
