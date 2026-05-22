import { useState, useEffect, useCallback } from "react";

export function useAdminData() {
  const [token, setToken] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(true);

  // Global Data States
  const [data, setData] = useState({
    banners: [],
    courses: [],
    blogs: [],
    studentWorks: [],
    testimonials: [],
    faqs: [],
    settings: {},
    contacts: [],
    shortVideos: [],
  });

  const [stats, setStats] = useState({
    courses: 0,
    blogs: 0,
    studentWorks: 0,
    testimonials: 0,
    contacts: 0,
  });

  const loadAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        bannersData,
        coursesData,
        blogsData,
        worksData,
        testimonialsData,
        faqsData,
        settingsData,
        contactsData,
        shortVideosData,
      ] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/banners").then((res) => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/courses").then((res) => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/blogs").then((res) => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/student-works").then((res) => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/testimonials").then((res) => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/faqs").then((res) => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/settings").then((res) => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/contact-submissions").then((res) => res.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/short-videos").then((res) => res.json()),
      ]);

      setData({
        banners: bannersData || [],
        courses: coursesData || [],
        blogs: blogsData || [],
        studentWorks: worksData || [],
        testimonials: testimonialsData || [],
        faqs: faqsData || [],
        settings: settingsData || {},
        contacts: contactsData || [],
        shortVideos: shortVideosData || [],
      });

      setStats({
        courses: coursesData?.length || 0,
        blogs: blogsData?.length || 0,
        studentWorks: worksData?.length || 0,
        testimonials: testimonialsData?.length || 0,
        contacts: contactsData?.length || 0,
      });
    } catch (err) {
      console.error("Error loading admin lists: ", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const savedToken = localStorage.getItem("ecole_admin_token");
    if (savedToken) {
      setToken(savedToken);
      loadAllData();
    } else {
      setLoading(false);
    }
  }, [loadAllData]);

  const handleLogout = () => {
    localStorage.removeItem("ecole_admin_token");
    setToken(null);
  };

  return {
    token,
    setToken,
    activeTab,
    setActiveTab,
    data,
    stats,
    loading,
    refreshData: loadAllData,
    handleLogout,
  };
}
