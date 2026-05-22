"use client";
import React, { useState } from "react";
import { useAdminContext } from "../layout";

export default function AdminTestimonials() {
  const { data, loadAllData } = useAdminContext();
  const { testimonials } = data;

  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [testimonialForm, setTestimonialForm] = useState({
    student_name: "", role: "", review: "", rating: 5
  });

  const saveTestimonial = async (e) => {
    e.preventDefault();
    const url = selectedTestimonial
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/testimonials/${selectedTestimonial.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}/api/testimonials`;
    const method = selectedTestimonial ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testimonialForm),
    });
    if (res.ok) {
      alert("Testimonial saved!");
      setSelectedTestimonial(null);
      setTestimonialForm({ student_name: "", role: "", review: "", rating: 5 });
      loadAllData();
    } else {
      alert("Failed to save testimonial.");
    }
  };

  const deleteTestimonial = async (id) => {
    if (!confirm("Delete testimonial?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/testimonials/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Testimonial deleted!");
      loadAllData();
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="font-serif text-2xl font-bold text-dark">Learner Testimonials</h3>
        <button
          onClick={() => {
            setSelectedTestimonial(null);
            setTestimonialForm({ student_name: "", role: "", review: "", rating: 5 });
          }}
          className="bg-dark text-cream rounded-full px-4 py-1.5 text-xs font-bold hover:bg-dark/80 transition"
        >
          + Add Testimonial
        </button>
      </div>

      <form onSubmit={saveTestimonial} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
        <h4 className="font-bold text-sm text-dark">{selectedTestimonial ? "Edit Testimonial" : "Add Student Review"}</h4>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Student Name</label>
            <input type="text" required value={testimonialForm.student_name} onChange={(e) => setTestimonialForm({ ...testimonialForm, student_name: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Role / Design Label</label>
            <input type="text" required value={testimonialForm.role} onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="Fashion Designer, NYC" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Rating Star (1-5)</label>
            <input type="number" min="1" max="5" required value={testimonialForm.rating} onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: parseInt(e.target.value) })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-dark/50 uppercase">Review Feedback</label>
          <textarea rows="2" required value={testimonialForm.review} onChange={(e) => setTestimonialForm({ ...testimonialForm, review: e.target.value })} className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2 text-sm focus:outline-none"></textarea>
        </div>

        <div className="flex gap-2 pt-2">
          <button type="submit" className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition">
            Save Testimonial
          </button>
          {selectedTestimonial && (
            <button
              type="button"
              onClick={() => {
                setSelectedTestimonial(null);
                setTestimonialForm({ student_name: "", role: "", review: "", rating: 5 });
              }}
              className="border border-dark/30 rounded-full px-6 py-2 text-xs font-medium hover:bg-dark hover:text-cream transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-bold text-sm text-dark uppercase tracking-wider">Learner Feedback Feeds</h4>
        <div className="divide-y divide-dark/5">
          {testimonials.map((t) => (
            <div key={t.id} className="py-4 flex justify-between items-center gap-4">
              <div>
                <h5 className="font-bold text-sm text-dark">{t.student_name}</h5>
                <p className="text-xs text-dark/40">{t.role} · {t.rating} ★ Rating</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedTestimonial(t);
                    setTestimonialForm({ student_name: t.student_name, role: t.role, review: t.review, rating: t.rating });
                  }}
                  className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                >
                  Edit
                </button>
                <button onClick={() => deleteTestimonial(t.id)} className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition">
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
