"use client";
import React, { useState } from "react";
import { useAdminContext } from "../layout";

export default function AdminCourses() {
  const { data, loadAllData } = useAdminContext();
  const { courses } = data;

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courseForm, setCourseForm] = useState({
    title: "", description: "", price: "", original_price: "",
    discount_percent: "", duration: "", category: "Couture", icon: "fas fa-vector-square", syllabus: "", buy_link: ""
  });
  const [courseFaqs, setCourseFaqs] = useState([{ question: "", answer: "" }]);
  const [courseFile, setCourseFile] = useState(null);
  const [coursePreview, setCoursePreview] = useState(null);

  const handleCourseChange = (e) => {
    const file = e.target.files[0];
    setCourseFile(file);
    setCoursePreview(file ? URL.createObjectURL(file) : null);
  };

  const saveCourse = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", courseForm.title || "");
    formData.append("description", courseForm.description || "");
    formData.append("price", courseForm.price || "");
    formData.append("original_price", courseForm.original_price || "");
    formData.append("discount_percent", courseForm.discount_percent || "");
    formData.append("duration", courseForm.duration || "");
    formData.append("category", courseForm.category || "");
    formData.append("icon", courseForm.icon || "fas fa-vector-square");
    formData.append("syllabus", courseForm.syllabus || "");
    formData.append("buy_link", courseForm.buy_link || "");
    formData.append("faqs", JSON.stringify(courseFaqs.filter(f => f.question.trim() && f.answer.trim())));
    formData.append("is_active", courseForm.is_active !== false ? "1" : "0");

    if (courseFile) {
      formData.append("cover_image", courseFile);
    }

    const isUpdate = !!selectedCourse;
    if (isUpdate) {
      formData.append("_method", "PUT");
    }

    const url = isUpdate
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/courses/${selectedCourse.slug || selectedCourse.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}/api/courses`;

    const res = await fetch(url, {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert(isUpdate ? "Course updated!" : "Course created!");
      setSelectedCourse(null);
      setCourseFile(null);
      setCoursePreview(null);
      setCourseForm({
        title: "", description: "", price: "", original_price: "",
        discount_percent: "", duration: "", category: "Couture", icon: "fas fa-vector-square", syllabus: "", buy_link: ""
      });
      setCourseFaqs([{ question: "", answer: "" }]);
      loadAllData();
    } else {
      alert("Failed to save course. Check console for details.");
    }
  };

  const deleteCourse = async (course) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    const identifier = course.slug || course.id;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/courses/${identifier}`, { method: "DELETE" });
    if (res.ok) {
      alert("Course deleted successfully!");
      loadAllData();
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="font-serif text-2xl font-bold text-dark">Manage Courses</h3>
        <button
          onClick={() => {
            setSelectedCourse(null);
            setCourseForm({
              title: "", description: "", price: "", original_price: "",
              discount_percent: "", duration: "", category: "Couture", icon: "fas fa-vector-square", syllabus: "", buy_link: ""
            });
            setCourseFaqs([{ question: "", answer: "" }]);
            setCourseFile(null);
            setCoursePreview(null);
          }}
          className="bg-dark text-cream rounded-full px-4 py-1.5 text-xs font-bold hover:bg-dark/80 transition"
        >
          + Add New Course
        </button>
      </div>

      <form onSubmit={saveCourse} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
        <h4 className="font-bold text-sm text-dark">{selectedCourse ? `Edit: ${selectedCourse.title}` : "Create Signature Course"}</h4>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Course Title</label>
            <input type="text" required value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Category Group</label>
            <input type="text" required value={courseForm.category} onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="Couture, Digital, Business" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Sale Price (₹)</label>
            <input type="text" required value={courseForm.price} onChange={(e) => setCourseForm({ ...courseForm, price: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Original Price (₹)</label>
            <input type="text" value={courseForm.original_price} onChange={(e) => setCourseForm({ ...courseForm, original_price: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Cohort Duration</label>
            <input type="text" value={courseForm.duration} onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="6 Weeks" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-dark/50 uppercase">Brief Description</label>
          <textarea rows="2" required value={courseForm.description} onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })} className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2 text-sm focus:outline-none"></textarea>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Course Cover Image</label>
            <input type="file" accept="image/*" onChange={handleCourseChange} className="w-full bg-white border border-dark/10 rounded-full px-4 py-1.5 text-xs focus:outline-none" />
          </div>
          {coursePreview && (
            <div className="space-y-1 mt-2">
              <label className="text-[10px] font-bold text-dark/50 uppercase">Preview</label>
              <div className="flex items-center">
                <img src={coursePreview} alt="Course Preview" className="h-12 w-auto rounded object-cover border border-dark/10 shadow-sm mr-2" />
                <button type="button" onClick={() => { setCourseFile(null); setCoursePreview(null); }} className="text-red-600 hover:text-red-800">✕</button>
              </div>
            </div>
          )}
          {selectedCourse && selectedCourse.cover_image && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-dark/50 uppercase">Current Cover Image</label>
              <img src={selectedCourse.cover_image.startsWith("http") ? selectedCourse.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${selectedCourse.cover_image}`} alt="Current Cover" className="h-12 w-auto rounded object-cover border border-dark/10 shadow-sm" />
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">FontAwesome Icon</label>
            <input type="text" value={courseForm.icon} onChange={(e) => setCourseForm({ ...courseForm, icon: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Discount Percent Tag</label>
            <input type="text" value={courseForm.discount_percent} onChange={(e) => setCourseForm({ ...courseForm, discount_percent: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="-40%" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-dark/50 uppercase">Course Syllabus (Comma-separated)</label>
          <input type="text" required value={courseForm.syllabus} onChange={(e) => setCourseForm({ ...courseForm, syllabus: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="Draping foundation, Pattern slicing, Fabric weight rules" />
        </div>

        {/* FAQ Builder */}
        <div className="space-y-3 bg-white/50 p-4 rounded-xl border border-dark/5">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Course FAQs</label>
            <button
              type="button"
              onClick={() => setCourseFaqs([...courseFaqs, { question: "", answer: "" }])}
              className="text-[10px] font-bold text-gold hover:text-[#b0884b] transition"
            >
              + Add FAQ
            </button>
          </div>
          {courseFaqs.map((faq, idx) => (
            <div key={idx} className="space-y-2 p-3 bg-white rounded-xl border border-dark/5 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gold">FAQ #{idx + 1}</span>
                {courseFaqs.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setCourseFaqs(courseFaqs.filter((_, i) => i !== idx))}
                    className="text-red-400 hover:text-red-600 text-xs font-bold transition"
                  >
                    ✕ Remove
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder="Question — e.g. Do I need prior experience?"
                value={faq.question}
                onChange={(e) => {
                  const updated = [...courseFaqs];
                  updated[idx].question = e.target.value;
                  setCourseFaqs(updated);
                }}
                className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
              />
              <textarea
                rows="2"
                placeholder="Answer — e.g. No, this course is designed for beginners..."
                value={faq.answer}
                onChange={(e) => {
                  const updated = [...courseFaqs];
                  updated[idx].answer = e.target.value;
                  setCourseFaqs(updated);
                }}
                className="w-full bg-cream/30 border border-dark/10 rounded-xl px-4 py-2 text-sm focus:outline-none"
              ></textarea>
            </div>
          ))}
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-dark/50 uppercase">Buy Now Link</label>
          <input type="text" value={courseForm.buy_link} onChange={(e) => setCourseForm({ ...courseForm, buy_link: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
        </div>

        <div className="flex gap-2 pt-2">
          <button type="submit" className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition">
            {selectedCourse ? "Update Module" : "Publish Course"}
          </button>
          {selectedCourse && (
            <button
              type="button"
              onClick={() => {
                setSelectedCourse(null);
                setCourseForm({
                  title: "", description: "", price: "", original_price: "",
                  discount_percent: "", duration: "", category: "", icon: "fas fa-vector-square", syllabus: "", buy_link: ""
                });
                setCourseFaqs([{ question: "", answer: "" }]);
              }}
              className="border border-dark/30 rounded-full px-6 py-2 text-xs font-medium hover:bg-dark hover:text-cream transition"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-bold text-sm text-dark uppercase tracking-wider">Active Cohorts</h4>
        <div className="divide-y divide-dark/5">
          {courses.map((c) => (
            <div key={c.id} className="py-4 flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-gold">
                  <i className={c.icon || "fas fa-vector-square"}></i>
                </div>
                <div>
                  <h5 className="font-bold text-sm text-dark">{c.title}</h5>
                  <p className="text-xs text-dark/40">{c.category} · ₹{c.price}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedCourse(c);
                    let sylStr = "";
                    try {
                      const parsed = JSON.parse(c.syllabus);
                      sylStr = Array.isArray(parsed) ? parsed.join(", ") : c.syllabus;
                    } catch (e) {
                      sylStr = c.syllabus;
                    }
                    setCourseForm({
                      title: c.title,
                      description: c.description || "",
                      price: c.price,
                      original_price: c.original_price || "",
                      discount_percent: c.discount_percent || "",
                      duration: c.duration || "",
                      category: c.category || "",
                      icon: c.icon || "fas fa-vector-square",
                      syllabus: sylStr,
                      buy_link: c.buy_link || "",
                    });
                    // Parse FAQs
                    try {
                      const parsedFaqs = JSON.parse(c.faqs);
                      setCourseFaqs(Array.isArray(parsedFaqs) && parsedFaqs.length > 0 ? parsedFaqs : [{ question: "", answer: "" }]);
                    } catch (e) {
                      setCourseFaqs([{ question: "", answer: "" }]);
                    }
                  }}
                  className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                >
                  Edit
                </button>
                <button onClick={() => deleteCourse(c)} className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition">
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
