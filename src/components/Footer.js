"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [settings, setSettings] = useState({
    company_name: "École Couture Fashion Institute",
    email: "hello@ecolecouture.com",
    phone: "+1 (800) 234-FASH",
    address: "Online — Global campus",
    instagram_url: "https://instagram.com/ecolecouture",
    youtube_url: "https://youtube.com/ecolecouture",
    tiktok_url: "https://tiktok.com/@ecolecouture",
    linkedin_url: "https://linkedin.com/school/ecolecouture",
  });

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data && Object.keys(data).length > 0) {
          setSettings((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-[#111] text-[#f4efe3]/90 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <i className="fas fa-scroll text-[#c59d5f] text-2xl"></i>
              <span className="font-serif text-2xl font-bold">NISHA RAJPUT COACHING</span>
            </div>
            <p className="text-sm mt-4 text-[#f4efe3]/60">
              India's most trusted fashion designing, tailoring and boutique training coaching. Turn your passion into a profession.
            </p>
            <div className="flex gap-4 mt-5">
              <a href={settings.instagram_url} target="_blank" rel="noreferrer" className="hover:text-[#c59d5f] transition text-lg"><i className="fab fa-instagram"></i></a>
              <a href={settings.tiktok_url} target="_blank" rel="noreferrer" className="hover:text-[#c59d5f] transition text-lg"><i className="fab fa-tiktok"></i></a>
              <a href={settings.youtube_url} target="_blank" rel="noreferrer" className="hover:text-[#c59d5f] transition text-lg"><i className="fab fa-youtube"></i></a>
              <a href={settings.linkedin_url} target="_blank" rel="noreferrer" className="hover:text-[#c59d5f] transition text-lg"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h5 className="font-bold text-lg">Explore</h5>
            <ul className="mt-3 space-y-2 text-sm text-[#f4efe3]/70">
              <li><Link href="/#courses" className="hover:text-[#c59d5f] transition">Courses</Link></li>
              <li><Link href="/about" className="hover:text-[#c59d5f] transition">About Us</Link></li>
              <li><Link href="/reviews" className="hover:text-[#c59d5f] transition">Reviews & Shows</Link></li>
              <li><Link href="/blog" className="hover:text-[#c59d5f] transition">Editorial Blog</Link></li>
              <li><Link href="/admin" className="hover:text-[#c59d5f] transition">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h5 className="font-bold text-lg">Resources</h5>
            <ul className="mt-3 space-y-2 text-sm text-[#f4efe3]/70">
              <li><Link href="/blog" className="hover:text-[#c59d5f] transition">Blog</Link></li>
              <li><a href="#" className="hover:text-[#c59d5f] transition">Download App</a></li>
              <li><Link href="/contact" className="hover:text-[#c59d5f] transition">Help Center</Link></li>
              <li><a href="#" className="hover:text-[#c59d5f] transition">Affiliate Program</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-bold text-lg">Get in touch</h5>
            <ul className="mt-3 space-y-2 text-sm text-[#f4efe3]/70">
              <li className="flex items-center gap-2">
                <i className="fas fa-envelope text-[#c59d5f]"></i>
                <span>{settings.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-phone-alt text-[#c59d5f]"></i>
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-map-marker-alt text-[#c59d5f]"></i>
                <span>{settings.address}</span>
              </li>
            </ul>
            <div className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="your email"
                className="bg-white/10 rounded-full px-4 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#c59d5f]"
              />
              <button className="bg-[#c59d5f] text-[#111] px-4 py-2 rounded-full text-sm font-bold hover:bg-[#b0884b] transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center text-xs text-[#f4efe3]/50 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} {settings.company_name}. All rights reserved.</span>
          <span>Privacy Policy · Terms of Sale · Cookie settings</span>
        </div>
      </div>
    </footer>
  );
}
