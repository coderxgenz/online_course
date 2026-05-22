"use client";
import { useState } from "react";

export default function CourseFaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="mt-12 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
          <i className="fas fa-question text-gold"></i>
        </div>
        <h3 className="font-serif text-2xl font-bold text-dark">
          Frequently Asked Questions
        </h3>
      </div>
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`bg-white rounded-2xl border transition-all duration-300 ${
                isOpen ? "border-gold/30 shadow-md" : "border-dark/5 hover:border-gold/20"
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="w-full flex items-center justify-between p-5 text-left gap-4"
              >
                <span className="font-semibold text-dark text-sm md:text-base">
                  {faq.question}
                </span>
                <span
                  className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300 ${
                    isOpen
                      ? "bg-gold text-dark rotate-180"
                      : "bg-dark/5 text-dark/50"
                  }`}
                >
                  <i className="fas fa-chevron-down text-xs"></i>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-5 pb-5 pt-0">
                  <div className="border-t border-dark/5 pt-4">
                    <p className="text-dark/70 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
