import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar({ stats, onLinkClick }) {
  const pathname = usePathname();

  const tabs = [
    { id: "dashboard", label: "Dashboard Hub", icon: "fa-chart-pie", href: "/admin" },
    { id: "banner", label: "Hero Banner", icon: "fa-image", href: "/admin/banner" },
    { id: "courses", label: "Our Courses", icon: "fa-scroll", href: "/admin/courses" },
    { id: "blogs", label: "Editorial Magazine", icon: "fa-feather-alt", href: "/admin/blogs" },
    { id: "founder", label: "Founder Story", icon: "fa-video", href: "/admin/founder" },
    { id: "short-videos", label: "Short Videos", icon: "fa-mobile-alt", href: "/admin/short-videos" },
    { id: "review-videos", label: "Slider Videos", icon: "fa-film", href: "/admin/review-videos" },
    { id: "testimonials", label: "Testimonials", icon: "fa-quote-left", href: "/admin/testimonials" },
    { id: "faqs", label: "Syllabus FAQs", icon: "fa-question-circle", href: "/admin/faqs" },
    { id: "mobile-app", label: "Mobile App", icon: "fa-download", href: "/admin/mobile-app" },
    { id: "contacts", label: "Inquiries Inbox", icon: "fa-envelope", badge: stats?.contacts || 0, href: "/admin/contacts" },
    { id: "settings", label: "Atelier Details", icon: "fa-cog", href: "/admin/settings" },
  ];

  return (
    <div className="space-y-1">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            onClick={onLinkClick}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-sm font-semibold transition focus:outline-none ${
              isActive
                ? "bg-dark text-cream shadow-md"
                : "text-dark/70 hover:bg-dark/5"
            }`}
          >
            <span className="flex items-center gap-3">
              <i className={`fas ${tab.icon} w-5 text-center ${isActive ? "text-gold" : ""}`}></i>
              {tab.label}
            </span>
            {tab.badge > 0 && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {tab.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
