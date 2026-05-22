"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function BlogClient() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        setBlogs(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading blogs:", err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-gold font-semibold uppercase text-xs tracking-widest">magazine</span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 text-dark">
          École Couture Editorial
        </h1>
        <p className="text-dark/60 mt-3 text-base">
          Expert insights on fashion forecasting, digital pattern making tutorials, couture history, and student runway stories.
        </p>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-2xl h-96 animate-pulse"></div>
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-20 text-dark/50">
          <i className="fas fa-feather-alt text-4xl text-gold mb-3 block"></i>
          <p>No editorial articles published yet.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="h-48 bg-[#cfc2ae] flex items-center justify-center relative text-cream font-bold text-lg uppercase overflow-hidden">
                  {blog.cover_image ? (
                    <Image
                      src={blog.cover_image.startsWith("http") ? blog.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${blog.cover_image}`}
                      alt={blog.title}
                      width={400}
                      height={200}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <i className="fas fa-feather-alt text-4xl text-gold"></i>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-xs text-gold font-bold uppercase tracking-wider">{blog.category}</p>
                  <h2 className="font-bold text-xl mt-2 text-dark line-clamp-2 hover:text-gold transition">
                    <Link href={`/blog/${blog.id}`}>{blog.title}</Link>
                  </h2>
                  <p className="text-dark/60 text-sm mt-2 line-clamp-3">{blog.excerpt}</p>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-dark/5 flex justify-between items-center mt-4">
                <span className="text-xs text-dark/40">{blog.read_time || "5 min read"}</span>
                <Link href={`/blog/${blog.id}`} className="text-gold text-sm font-semibold hover:underline">
                  Read article →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
