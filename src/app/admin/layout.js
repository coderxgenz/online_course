"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import { usePathname } from "next/navigation";

const AdminContext = createContext();

export function useAdminContext() {
  return useContext(AdminContext);
}

export default function AdminLayout({ children }) {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  // Show cached logo instantly without waiting for API
  const [cachedLogoUrl, setCachedLogoUrl] = useState(null);

  // Initialise cached logo from localStorage on first render
  React.useEffect(() => {
    const saved = localStorage.getItem("ecole_logo_url");
    if (saved) setCachedLogoUrl(saved);
  }, []);

  const pathname = usePathname();

  // Global Data States
  const [data, setData] = useState({
    banners: [], courses: [], blogs: [], studentWorks: [],
    testimonials: [], faqs: [], settings: {}, contacts: [], shortVideos: [], reviewVideos: []
  });

  const [stats, setStats] = useState({
    courses: 0, blogs: 0, studentWorks: 0, testimonials: 0, contacts: 0,
  });

  const loadAllData = async () => {
    try {
      const [
        bannersData, coursesData, blogsData, worksData,
        testimonialsData, faqsData, settingsData, contactsData, shortVideosData, reviewVideosData
      ] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/banners`).then(res => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/courses`).then(res => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs`).then(res => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/student-works`).then(res => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/testimonials`).then(res => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/faqs`).then(res => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings`).then(res => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact-submissions`).then(res => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/short-videos`).then(res => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/review-videos`).then(res => res.json()),
      ]);

      const settings = settingsData || {};
      setData({
        banners: bannersData || [], courses: coursesData || [], blogs: blogsData || [],
        studentWorks: worksData || [], testimonials: testimonialsData || [], faqs: faqsData || [],
        settings, contacts: contactsData || [], shortVideos: shortVideosData || [], reviewVideos: reviewVideosData || [],
      });

      // Cache logo URL so it shows instantly on next visit
      if (settings.logo_image) {
        const logoUrl = settings.logo_image.startsWith("http")
          ? settings.logo_image
          : `${process.env.NEXT_PUBLIC_API_URL}${settings.logo_image}`;
        localStorage.setItem("ecole_logo_url", logoUrl);
        setCachedLogoUrl(logoUrl);
      }

      setStats({
        courses: coursesData?.length || 0, blogs: blogsData?.length || 0,
        studentWorks: worksData?.length || 0, testimonials: testimonialsData?.length || 0,
        contacts: contactsData?.filter(c => !c.is_read).length || 0,
      });
    } catch (err) {
      console.error("Error loading admin lists: ", err);
    }
  };

  useEffect(() => {
    const savedToken = localStorage.getItem("ecole_admin_token");
    if (savedToken) {
      setToken(savedToken);
      loadAllData();
    }
    setLoading(false);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/login`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const resData = await res.json();
      if (res.ok && resData.token) {
        localStorage.setItem("ecole_admin_token", resData.token);
        setToken(resData.token);
        loadAllData();
      } else {
        setLoginError(resData.message || "Invalid credentials.");
      }
    } catch (err) {
      setLoginError("Failed to connect to backend server.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("ecole_admin_token");
    setToken(null);
  };

  if (loading) return null;

  // LOGIN SCREEN
  if (!token) {
    return (
      <div className="bg-cream min-h-screen flex items-center justify-center p-6">
        <main className="max-w-md w-full">
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-dark/5 w-full space-y-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold via-dark to-gold"></div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <i className="fas fa-lock text-2xl text-gold"></i>
              </div>
              <h1 className="font-serif text-3xl font-bold text-dark">Admin Entrance</h1>
              <p className="text-dark/50 text-sm">Secure access for École Couture staff</p>
            </div>
            {loginError && <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-100">{loginError}</div>}
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-dark/70 uppercase tracking-wider pl-2">Email Address</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-dark/5 border border-transparent focus:border-gold/50 rounded-2xl px-5 py-3.5 text-sm focus:outline-none transition-all" placeholder="admin@ecolecouture.com" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-dark/70 uppercase tracking-wider pl-2">Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-dark/5 border border-transparent focus:border-gold/50 rounded-2xl px-5 py-3.5 text-sm focus:outline-none transition-all" placeholder="••••••••" />
              </div>
              <button type="submit" className="w-full bg-dark text-cream hover:bg-black rounded-2xl py-4 text-sm font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 mt-2">
                Access Dashboard
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  // FULL SCREEN ADMIN DASHBOARD
  return (
    <AdminContext.Provider value={{ token, data, stats, loadAllData }}>
      <div className="flex h-screen bg-[#f4f7f6] overflow-hidden font-sans text-dark">
        
        {/* Mobile Overlay */}
        {isMobileOpen && (
          <div 
            onClick={() => setIsMobileOpen(false)} 
            className="fixed inset-0 z-40 bg-dark/40 backdrop-blur-sm lg:hidden transition-opacity" 
          />
        )}
        
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-dark/5 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex flex-col ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="h-20 flex items-center justify-between px-6 border-b border-dark/5 shrink-0">
            <div>
              {cachedLogoUrl && (
                <img
                  src={cachedLogoUrl}
                  alt="Admin Logo"
                  className="h-10 w-auto object-contain"
                  fetchPriority="high"
                  loading="eager"
                />
              )}
            </div>
            <button onClick={() => setIsMobileOpen(false)} className="lg:hidden w-8 h-8 flex items-center justify-center bg-dark/5 rounded-full text-dark/70 hover:bg-dark/10">
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className="p-4 flex-1 overflow-y-auto">
            <Sidebar stats={stats} onLinkClick={() => setIsMobileOpen(false)} />
          </div>
          <div className="p-4 border-t border-dark/5 shrink-0">
            <div className="bg-cream/50 rounded-2xl p-4 text-center">
              <div className="w-10 h-10 bg-gold text-dark font-bold rounded-full flex items-center justify-center mx-auto mb-2 text-sm shadow-md">
                AD
              </div>
              <p className="text-sm font-bold text-dark">System Admin</p>
              <p className="text-xs text-dark/50 truncate">admin@ecole.com</p>
            </div>
          </div>
        </div>

        {/* Main Content Wrapper */}
        <div className="flex-1 flex flex-col h-screen overflow-hidden min-w-0">
          
          {/* Top Header */}
          <header className="h-20 bg-white/80 backdrop-blur-md border-b border-dark/5 flex items-center justify-between px-6 lg:px-10 shrink-0 shadow-sm z-30 relative">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsMobileOpen(true)} 
                className="lg:hidden w-10 h-10 flex items-center justify-center bg-white border border-dark/10 text-dark rounded-full shadow-sm hover:bg-dark/5"
              >
                <i className="fas fa-bars"></i>
              </button>
              <div className="hidden lg:block">
                <h1 className="font-semibold text-xl text-dark capitalize">
                  {pathname === "/admin" ? "Dashboard Overview" : pathname.replace("/admin/", "").replace("-", " ")}
                </h1>
                <p className="text-xs text-dark/50 font-medium">Manage and update your platform content</p>
              </div>
            </div>

            <div className="flex items-center gap-4 md:gap-6">
              <a href="/" target="_blank" rel="noreferrer" className="hidden sm:flex items-center gap-2 text-sm font-bold text-dark/70 hover:text-gold transition bg-white border border-dark/10 px-4 py-2 rounded-full shadow-sm hover:shadow-md">
                <i className="fas fa-external-link-alt text-xs"></i> View Live Site
              </a>
              <div className="h-8 w-px bg-dark/10 hidden sm:block"></div>
              <button onClick={handleLogout} className="flex items-center gap-2 text-red-600 bg-red-50 hover:bg-red-100 border border-red-100 px-5 py-2.5 rounded-full text-xs font-bold transition shadow-sm hover:shadow-md">
                <i className="fas fa-sign-out-alt"></i> <span className="hidden sm:inline">Secure Logout</span>
              </button>
            </div>
          </header>

          {/* Main Scrollable Dashboard Content */}
          <main className="flex-1 overflow-y-auto p-6 lg:p-10 bg-[#f4f7f6]">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
          
        </div>
      </div>
    </AdminContext.Provider>
  );
}
