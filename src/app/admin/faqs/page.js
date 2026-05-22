"use client";
import React, { useState } from "react";
import { useAdminContext } from "../layout";

export default function AdminFaqs() {
  const { data, loadAllData } = useAdminContext();
  const { faqs } = data;

  const [selectedFaq, setSelectedFaq] = useState(null);
  const [faqForm, setFaqForm] = useState({ question: "", answer: "", order: 1 });

  const saveFaq = async (e) => {
    e.preventDefault();
    const url = selectedFaq
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/faqs/${selectedFaq.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}/api/faqs`;
    const method = selectedFaq ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(faqForm),
    });
    if (res.ok) {
      alert("FAQ question saved!");
      setSelectedFaq(null);
      setFaqForm({ question: "", answer: "", order: 1 });
      loadAllData();
    } else {
      alert("Failed to save FAQ.");
    }
  };

  const deleteFaq = async (id) => {
    if (!confirm("Delete this FAQ question?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/faqs/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("FAQ deleted!");
      loadAllData();
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="font-serif text-2xl font-bold text-dark">Syllabus Accordion FAQs</h3>
        <button
          onClick={() => {
            setSelectedFaq(null);
            setFaqForm({ question: "", answer: "", order: 1 });
          }}
          className="bg-dark text-cream rounded-full px-4 py-1.5 text-xs font-bold hover:bg-dark/80 transition"
        >
          + Add FAQ
        </button>
      </div>

      <form onSubmit={saveFaq} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
        <h4 className="font-bold text-sm text-dark">{selectedFaq ? "Edit FAQ" : "Publish FAQ Question"}</h4>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-1 md:col-span-2">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Question</label>
            <input type="text" required value={faqForm.question} onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Order</label>
            <input type="number" value={faqForm.order} onChange={(e) => setFaqForm({ ...faqForm, order: parseInt(e.target.value) })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-dark/50 uppercase">Answer</label>
          <textarea rows="3" required value={faqForm.answer} onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })} className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2 text-sm focus:outline-none"></textarea>
        </div>

        <div className="flex gap-2 pt-2">
          <button type="submit" className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition">
            Save FAQ
          </button>
          {selectedFaq && (
            <button
              type="button"
              onClick={() => {
                setSelectedFaq(null);
                setFaqForm({ question: "", answer: "", order: 1 });
              }}
              className="border border-dark/30 rounded-full px-6 py-2 text-xs font-medium hover:bg-dark hover:text-cream transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-bold text-sm text-dark uppercase tracking-wider">Active Questions</h4>
        <div className="divide-y divide-dark/5">
          {faqs.map((f) => (
            <div key={f.id} className="py-4 flex justify-between items-center gap-4">
              <div>
                <h5 className="font-bold text-sm text-dark">{f.question}</h5>
                <p className="text-xs text-dark/40 line-clamp-1">{f.answer}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedFaq(f);
                    setFaqForm({ question: f.question, answer: f.answer, order: f.order });
                  }}
                  className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                >
                  Edit
                </button>
                <button onClick={() => deleteFaq(f.id)} className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
