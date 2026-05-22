"use client";
import Link from "next/link";
import { useState } from "react";

// logoUrl is passed from Server Components so it's available on first render (no flash)
export default function Navbar({ logoUrl }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full py-4 px-6 md:px-12 lg:px-20 border-b border-black/10 sticky top-0 bg-[#f4efe3]/95 backdrop-blur-sm z-30">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          {logoUrl ? (
            <img src={logoUrl} alt="Logo" className="h-12 w-auto object-contain" fetchPriority="high" loading="eager" />
          ) : (
            <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-[#111]">
              NISHA RAJPUT<span className="text-[#c59d5f]"> COACHING</span>
            </span>
          )}
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#111] text-xl focus:outline-none"
        >
          <i className={`fas ${isOpen ? "fa-times" : "fa-bars"}`}></i>
        </button>

        <div className={`${isOpen ? "flex w-full mt-4" : "hidden"} md:flex md:w-auto md:mt-0 flex-col md:flex-row gap-6 md:gap-8 text-sm font-medium items-center`}>
          <Link href="/" className="hover:text-[#c59d5f] transition">Home</Link>
          <Link href="/courses" className="hover:text-[#c59d5f] transition">Courses</Link>
          <Link href="/about" className="hover:text-[#c59d5f] transition">About Us</Link>
          <Link href="/reviews" className="hover:text-[#c59d5f] transition">Reviews</Link>
          <Link href="/blog" className="hover:text-[#c59d5f] transition">Blog</Link>
          <Link href="/contact" className="hover:text-[#c59d5f] transition">Contact</Link>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          <Link href="/#courses" className="bg-[#c59d5f] text-[#111] rounded-full px-5 py-2 text-sm font-bold shadow-md hover:bg-[#b0884b] transition">
            Enroll Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
