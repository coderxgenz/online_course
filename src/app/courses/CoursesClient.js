"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function CoursesClient() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/courses", {
      headers: { "Accept": "application/json" }
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load courses");
        return res.json();
      })
      .then((data) => {
        setCourses(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading courses:", err);
        setLoading(false);
      });
  }, []);

  const categories = ["All", ...new Set(courses.map((c) => c.category).filter(Boolean))];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-gold font-semibold uppercase text-xs tracking-widest">Atelier Catalog</span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 text-dark">
          Our Signature Curriculum
        </h1>
        <p className="text-dark/60 mt-3 text-base">
          Explore industry-crafted, self-paced certification cohorts led by expert atelier directors.
          Select a pathway below to refine your search.
        </p>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white/60 backdrop-blur-sm p-4 rounded-3xl border border-dark/5 shadow-sm mb-12">
        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition ${
                selectedCategory === category
                  ? "bg-gold text-dark shadow-sm"
                  : "bg-dark/5 hover:bg-dark/10 text-dark/70"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-dark/40">
            <i className="fas fa-search text-sm"></i>
          </span>
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-dark/5 border border-dark/5 rounded-full pl-10 pr-4 py-2.5 text-xs font-semibold focus:outline-none focus:bg-white focus:ring-1 focus:ring-gold transition"
          />
        </div>
      </div>

      {/* Courses Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-2xl h-96 animate-pulse"></div>
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="text-center py-20 text-dark/50">
          <i className="fas fa-scroll text-4xl text-gold mb-3 block"></i>
          <p>No matches found in our atelier collection.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:scale-[1.01] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between border border-dark/5"
            >
              <div>
                <div className="h-52 bg-[#ddcfbc] flex items-center justify-center relative overflow-hidden">
                  {course.cover_image ? (
                    <Image
                      src={course.cover_image.startsWith("http") ? course.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${course.cover_image}`}
                      alt={course.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <i className={`${course.icon || "fas fa-vector-square"} text-5xl text-gold`}></i>
                  )}
                  {course.category && (
                    <span className="absolute top-4 left-4 bg-dark text-cream text-xs uppercase font-bold px-3 py-1 rounded-full z-10">
                      {course.category}
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <h2 className="font-serif text-xl font-bold text-dark leading-snug">{course.title}</h2>
                    {course.discount_percent && (
                      <span className="bg-gold/20 text-gold text-xs font-bold px-2 py-0.5 rounded-full shrink-0">
                        {course.discount_percent}
                      </span>
                    )}
                  </div>
                  <p className="text-dark/60 text-sm line-clamp-3 leading-relaxed">{course.description}</p>
                  {course.duration && (
                    <div className="text-xs text-dark/40 flex items-center gap-1.5 pt-1">
                      <i className="far fa-clock text-gold"></i> Duration: {course.duration}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-bold text-gold">₹{course.price}</span>
                  {course.original_price && (
                    <span className="line-through text-dark/40 text-sm">₹{course.original_price}</span>
                  )}
                </div>
                <Link
                  href={`/courses/${course.slug}`}
                  className="w-full text-center bg-dark text-cream rounded-full py-2.5 font-bold hover:bg-gold hover:text-dark transition-all duration-300 block text-xs tracking-wider uppercase"
                >
                  Learn & Enroll →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
