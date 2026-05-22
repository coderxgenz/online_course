"use client";

import { useEffect, useState } from "react";

export default function ContactClient() {
  const [settings, setSettings] = useState({
    email: "hello@ecolecouture.com",
    phone: "+1 (800) 234-FASH",
    address: "Online — Global campus",
  });

  const [courses, setCourses] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data && Object.keys(data).length > 0) {
          setSettings((prev) => ({ ...prev, ...data }));
        }
      })
      .catch((err) => console.error("Error loading contact settings:", err));

    fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/courses")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCourses(data);
      })
      .catch(() => { });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    let newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    const numericPhone = form.phone ? form.phone.replace(/\D/g, "") : "";
    if (!numericPhone) {
      newErrors.phone = "Phone number is required.";
    } else if (numericPhone.length < 10) {
      newErrors.phone = "Phone number must be at least 10 digits.";
    }

    if (!form.course) newErrors.course = "Please select a course.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setSuccess(true);
        setForm({ name: "", email: "", phone: "", course: "", message: "" });
      } else {
        alert("Failed to submit message. Please check all inputs.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong connecting to backend.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full bg-cream/30 border ${errors[field] ? "border-red-600 focus:ring-red-600" : "border-dark/10 focus:ring-gold"
    } rounded-full px-5 py-2.5 text-sm focus:outline-none focus:ring-1 transition`;

  const selectClass = (field) =>
    `w-full bg-cream/30 border ${errors[field] ? "border-red-600 focus:ring-red-600" : "border-dark/10 focus:ring-gold"
    } rounded-full px-5 py-2.5 text-sm focus:outline-none focus:ring-1 transition appearance-none`;

  const textareaClass = (field) =>
    `w-full bg-cream/30 border ${errors[field] ? "border-red-600 focus:ring-red-600" : "border-dark/10 focus:ring-gold"
    } rounded-2xl px-5 py-3 text-sm focus:outline-none focus:ring-1 transition`;

  const ErrorMsg = ({ field }) =>
    errors[field] ? (
      <p className="text-red-800 text-xs font-medium mt-1 ml-2 flex items-center gap-1">
        <i className="fas fa-exclamation-circle"></i> {errors[field]}
      </p>
    ) : null;

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-gold font-semibold uppercase text-xs tracking-widest">get in touch</span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 text-dark">
          Connect With Our Studio
        </h1>
        <p className="text-dark/60 mt-3 text-base">
          Have questions about signature programs, digital licenses, or scholarships? Drop us a line.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12 items-start">
        {/* Contact details */}
        <div className="lg:col-span-2 space-y-8 bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-white shadow-sm">
          <div>
            <h3 className="font-serif text-xl font-bold text-dark mb-4">Studio Details</h3>
            <ul className="space-y-4 text-sm text-dark/70">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-gold">
                  <i className="fas fa-envelope"></i>
                </div>
                <span>{settings.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-gold">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-gold">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <span>{settings.address}</span>
              </li>
            </ul>
          </div>

          <div className="border-t border-dark/5 pt-6">
            <h4 className="font-semibold text-sm text-dark mb-2">Office Hours</h4>
            <p className="text-xs text-dark/50 leading-relaxed">
              Monday — Friday: 9:00 AM – 6:00 PM EST <br />
              Saturday — Sunday: Closed (Student portal active 24/7)
            </p>
          </div>

          <div className="w-full h-48 rounded-xl overflow-hidden shadow-inner border border-dark/5 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25280011504!2d-74.11976332152865!3d40.69766374859258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Contact form */}
        <div className="lg:col-span-3 bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-dark/5">
          <h3 className="font-serif text-2xl font-bold text-dark mb-6">Send Message</h3>

          {success ? (
            <div className="bg-gold/15 text-gold border border-gold/30 rounded-xl p-6 text-center space-y-2">
              <i className="fas fa-check-circle text-4xl block animate-bounce"></i>
              <h4 className="font-bold text-lg">Message Sent Successfully!</h4>
              <p className="text-sm">Thank you for getting in touch. An academic representative will reply to you within 24 hours.</p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-4 text-xs font-bold underline cursor-pointer hover:text-dark transition"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Name & Email */}
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-xs font-semibold text-dark/70 uppercase">
                    Your Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={form.name}
                    onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: null }); }}
                    className={inputClass("name")}
                    placeholder="Alicia"
                  />
                  <ErrorMsg field="name" />
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="text-xs font-semibold text-dark/70 uppercase">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={form.email}
                    onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: null }); }}
                    className={inputClass("email")}
                    placeholder="alicia@example.com"
                  />
                  <ErrorMsg field="email" />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label htmlFor="phone" className="text-xs font-semibold text-dark/70 uppercase">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={form.phone}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^[0-9+\-\s()]*$/.test(val)) {
                      setForm({ ...form, phone: val });
                      setErrors({ ...errors, phone: null });
                    }
                  }}
                  className={inputClass("phone")}
                  placeholder="+91 9876543210"
                  maxLength="15"
                />
                <ErrorMsg field="phone" />
              </div>

              {/* Course - Full Row */}
              <div className="space-y-1">
                <label htmlFor="course" className="text-xs font-semibold text-dark/70 uppercase">
                  Interested Course <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <select
                    id="course"
                    value={form.course}
                    onChange={(e) => { setForm({ ...form, course: e.target.value }); setErrors({ ...errors, course: null }); }}
                    className={selectClass("course")}
                    style={{ WebkitAppearance: "none", MozAppearance: "none", appearance: "none" }}
                  >
                    <option value="">— Select a Course —</option>
                    {courses.length > 0 ? (
                      courses.map((c) => (
                        <option key={c.id} value={c.title}>{c.title}</option>
                      ))
                    ) : (
                      <>
                        <option value="Fashion Designing">Fashion Designing</option>
                        <option value="Tailoring">Tailoring</option>
                        <option value="Boutique Management">Boutique Management</option>
                        <option value="Kurti Making">Kurti Making</option>
                        <option value="Blouse Stitching">Blouse Stitching</option>
                        <option value="Lehenga Drafting">Lehenga Drafting</option>
                      </>
                    )}
                  </select>
                  <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-dark/40 text-xs pointer-events-none"></i>
                </div>
                <ErrorMsg field="course" />
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label htmlFor="message" className="text-xs font-semibold text-dark/70 uppercase">Message</label>
                <textarea
                  id="message"
                  rows="5"
                  value={form.message}
                  onChange={(e) => { setForm({ ...form, message: e.target.value }); setErrors({ ...errors, message: null }); }}
                  className={textareaClass("message")}
                  placeholder="Describe your design queries..."
                ></textarea>
                <ErrorMsg field="message" />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-dark text-cream rounded-full py-3 text-sm font-bold shadow-lg hover:bg-dark/95 transition flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><i className="fas fa-spinner animate-spin"></i> Submitting...</>
                ) : (
                  <><i className="fas fa-paper-plane"></i> Send Inquiry</>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
