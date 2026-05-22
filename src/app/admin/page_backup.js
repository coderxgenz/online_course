"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Sidebar from "./components/Sidebar";
import MobileAppTab from "./components/MobileAppTab";
export default function AdminDashboard() {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState({
    courses: 0,
    blogs: 0,
    studentWorks: 0,
    testimonials: 0,
    contacts: 0,
  });

  // Dynamic Data Lists
  const [banners, setBanners] = useState([]);
  const [courses, setCourses] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [studentWorks, setStudentWorks] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [shortVideos, setShortVideos] = useState([]);
  const [settings, setSettings] = useState({});
  const [contacts, setContacts] = useState([]);

  // Form states for creating/editing
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courseForm, setCourseForm] = useState({
    title: "", description: "", price: "", original_price: "",
    discount_percent: "", duration: "", category: "", icon: "fas fa-vector-square", syllabus: "", buy_link: ""
  });

  const [courseFile, setCourseFile] = useState(null);
  const [coursePreview, setCoursePreview] = useState(null);

  const [selectedBlog, setSelectedBlog] = useState(null);
  const [blogForm, setBlogForm] = useState({
    title: "", category: "DESIGN TRENDS", excerpt: "", content: "", read_time: "5 min read"
  });
  const [blogFile, setBlogFile] = useState(null);
  const [blogPreview, setBlogPreview] = useState(null);

  const [selectedBanner, setSelectedBanner] = useState(null);
  const [bannerForm, setBannerForm] = useState({
    title: "", subtitle: "", sale_price: "", original_price: "",
    discount_label: "", button_text: "", is_active: true
  });
  const [bannerPreview, setBannerPreview] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);

  const [selectedWork, setSelectedWork] = useState(null);
  const [workForm, setWorkForm] = useState({
    title: "", designer_name: "", category: "", description: "", video_url: ""
  });

  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [testimonialForm, setTestimonialForm] = useState({
    student_name: "", role: "", review: "", rating: 5
  });

  const [selectedFaq, setSelectedFaq] = useState(null);
  const [faqForm, setFaqForm] = useState({
    question: "", answer: "", order: 1
  });
  
  const [selectedShortVideo, setSelectedShortVideo] = useState(null);
  const [shortVideoForm, setShortVideoForm] = useState({
    tag_name: "LIVE", tag_color: "bg-pink-500", order: 1, video_path: ""
  });
  const [shortVideoFile, setShortVideoFile] = useState(null);
  const [shortVideoPreview, setShortVideoPreview] = useState(null);

  const [settingsForm, setSettingsForm] = useState({
    company_name: "", email: "", phone: "", address: "",
    instagram_url: "", youtube_url: "", tiktok_url: "", linkedin_url: "",
    about_us_content: "",
    founder_video_url: ""
  });

  // Check login token
  useEffect(() => {
    const savedToken = localStorage.getItem("ecole_admin_token");
    if (savedToken) {
      setToken(savedToken);
      loadAllData();
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem("ecole_admin_token", data.token);
        setToken(data.token);
      } else {
        setLoginError(data.message || "Invalid credentials. Use admin@ecolecouture.com / adminpassword");
      }
    } catch (err) {
      setLoginError("Failed to connect to backend server.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("ecole_admin_token");
    setToken(null);
  };

  const loadAllData = () => {
    // Public GET endpoints
    Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/banners").then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/courses").then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/blogs").then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/student-works").then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/testimonials").then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/faqs").then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/settings").then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/contact-submissions").then((res) => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/short-videos").then((res) => res.json()),
    ])
      .then(([bannersData, coursesData, blogsData, worksData, testimonialsData, faqsData, settingsData, contactsData, shortVideosData]) => {
        setBanners(bannersData || []);
        setCourses(coursesData || []);
        setBlogs(blogsData || []);
        setStudentWorks(worksData || []);
        setTestimonials(testimonialsData || []);
        setFaqs(faqsData || []);
        setSettings(settingsData || {});
        setSettingsForm(settingsData || {});
        setContacts(contactsData || []);
        setShortVideos(shortVideosData || []);

        setStats({
          courses: coursesData?.length || 0,
          blogs: blogsData?.length || 0,
          studentWorks: worksData?.length || 0,
          testimonials: testimonialsData?.length || 0,
          contacts: contactsData?.length || 0,
        });

        if (bannersData && bannersData.length > 0) {
          setSelectedBanner(bannersData[0]);
          setBannerForm(bannersData[0]);
        }
      })
      .catch((err) => console.error("Error loading admin lists: ", err));
  };

  // --- CRUD FUNCTIONS ---

  // Handle banner image change for preview
  const handleBannerChange = (e) => {
    const file = e.target.files[0];
    setBannerFile(file);
    setBannerPreview(file ? URL.createObjectURL(file) : null);
  };

  // Handle course cover image change for preview
  const handleCourseChange = (e) => {
    const file = e.target.files[0];
    setCourseFile(file);
    setCoursePreview(file ? URL.createObjectURL(file) : null);
  };

  // Handle blog cover image change for preview
  const handleBlogChange = (e) => {
    const file = e.target.files[0];
    setBlogFile(file);
    setBlogPreview(file ? URL.createObjectURL(file) : null);
  };

  // 1. BANNER SAVE
  const saveBanner = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", bannerForm.title || "");
    formData.append("subtitle", bannerForm.subtitle || "");
    formData.append("sale_price", bannerForm.sale_price || "");
    formData.append("original_price", bannerForm.original_price || "");
    formData.append("discount_label", bannerForm.discount_label || "");
    formData.append("button_text", bannerForm.button_text || "");
    formData.append("is_active", bannerForm.is_active ? "1" : "0");

    if (bannerFile) {
      formData.append("image", bannerFile);
    }

    const isUpdate = !!selectedBanner;
    if (isUpdate) {
      formData.append("_method", "PUT");
    }

    const url = isUpdate
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/banners/${selectedBanner.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}` + "/api/banners";

    const res = await fetch(url, {
      method: "POST", // Laravel requires POST with _method=PUT for multipart updates
      body: formData,
    });

    if (res.ok) {
      alert("Banner saved successfully!");
      setBannerFile(null);
      setBannerPreview(null);
      loadAllData();
    } else {
      const text = await res.text();
      console.error("Banner save error:", text);
      alert("Failed to save banner. Check console for details.");
    }
  };

  // 2. COURSE SAVE / DELETE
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
    formData.append("is_active", courseForm.is_active !== false ? "1" : "0");

    if (courseFile) {
      formData.append("cover_image", courseFile);
    }

    const isUpdate = !!selectedCourse;
    if (isUpdate) {
      formData.append("_method", "PUT");
    }

    const url = isUpdate
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/courses/${selectedCourse.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}` + "/api/courses";

    const res = await fetch(url, {
      method: "POST", // Laravel requires POST with _method=PUT for multipart updates
      body: formData,
      headers: {},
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
      loadAllData();
    } else {
      const text = await res.text();
      console.error("Course save error:", text);
      alert("Failed to save course. Check console for details.");
    }
  };

  const deleteCourse = async (id) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/courses/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Course deleted successfully!");
      loadAllData();
    }
  };

  // 3. BLOG SAVE / DELETE
  const saveBlog = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", blogForm.title || "");
    formData.append("category", blogForm.category || "");
    formData.append("excerpt", blogForm.excerpt || "");
    formData.append("content", blogForm.content || "");
    formData.append("read_time", blogForm.read_time || "");

    if (blogFile) {
      formData.append("cover_image", blogFile);
    }

    const isUpdate = !!selectedBlog;
    if (isUpdate) {
      formData.append("_method", "PUT");
    }

    const url = isUpdate
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/blogs/${selectedBlog.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}` + "/api/blogs";

    const res = await fetch(url, {
      method: "POST", // Method spoofing for file uploads
      body: formData,
    });

    if (res.ok) {
      alert(isUpdate ? "Blog article updated!" : "Blog article created!");
      setSelectedBlog(null);
      setBlogFile(null);
      setBlogPreview(null);
      setBlogForm({ title: "", category: "DESIGN TRENDS", excerpt: "", content: "", read_time: "5 min read" });
      loadAllData();
    } else {
      console.error("Blog save error");
      alert("Failed to save blog. Check console for details.");
    }
  };

  const deleteBlog = async (id) => {
    if (!confirm("Delete this blog article?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Blog deleted!");
      loadAllData();
    }
  };

  // 4. PORTFOLIO SAVE / DELETE
  const saveWork = async (e) => {
    e.preventDefault();
    const url = selectedWork
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/student-works/${selectedWork.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}` + "/api/student-works";
    const method = selectedWork ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(workForm),
    });
    if (res.ok) {
      alert("Student work saved successfully!");
      setSelectedWork(null);
      setWorkForm({ title: "", designer_name: "", category: "", description: "", video_url: "" });
      loadAllData();
    }
  };

  const deleteWork = async (id) => {
    if (!confirm("Delete student work?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/student-works/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Student work deleted!");
      loadAllData();
    }
  };

  // 5. TESTIMONIAL SAVE / DELETE
  const saveTestimonial = async (e) => {
    e.preventDefault();
    const url = selectedTestimonial
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/testimonials/${selectedTestimonial.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}` + "/api/testimonials";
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

  // 6. FAQ SAVE / DELETE
  const saveFaq = async (e) => {
    e.preventDefault();
    const url = selectedFaq
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/faqs/${selectedFaq.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}` + "/api/faqs";
    const method = selectedFaq ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(faqForm),
    });
    if (res.ok) {
      alert("FAQ question saved!");
      setSelectedFaq(null);
      setFaqForm({ question: "", answer: "", order: 1 });
      loadAllData();
    }
  };

  const deleteFaq = async (id) => {
    if (!confirm("Delete this FAQ question?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/faqs/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("FAQ deleted!");
      loadAllData();
    }
  };

  // 6.5 SHORT VIDEOS SAVE / DELETE
  const handleShortVideoChange = (e) => {
    const file = e.target.files[0];
    setShortVideoFile(file);
    setShortVideoPreview(file ? URL.createObjectURL(file) : null);
  };

  const saveShortVideo = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("tag_name", shortVideoForm.tag_name || "");
    formData.append("tag_color", shortVideoForm.tag_color || "");
    formData.append("order", shortVideoForm.order || 1);
    
    if (shortVideoForm.video_path && !shortVideoFile) {
        formData.append("video_path", shortVideoForm.video_path);
    }
    if (shortVideoFile) {
      formData.append("video", shortVideoFile);
    }

    const isUpdate = !!selectedShortVideo;
    if (isUpdate) {
      formData.append("_method", "PUT");
    }

    const url = isUpdate
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/short-videos/${selectedShortVideo.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}` + "/api/short-videos";

    const res = await fetch(url, {
      method: "POST", // Laravel multipart
      body: formData,
    });

    if (res.ok) {
      alert("Short Video saved!");
      setSelectedShortVideo(null);
      setShortVideoFile(null);
      setShortVideoPreview(null);
      setShortVideoForm({ tag_name: "LIVE", tag_color: "bg-pink-500", order: 1, video_path: "" });
      loadAllData();
    } else {
      alert("Failed to save short video.");
    }
  };

  const deleteShortVideo = async (id) => {
    if (!confirm("Delete this short video?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/short-videos/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Video deleted!");
      loadAllData();
    }
  };

  // 7. SETTINGS SAVE
  const saveSettings = async (e) => {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settingsForm),
    });
    if (res.ok) {
      alert("Company details updated successfully!");
      loadAllData();
    }
  };

  // 7.5 MOBILE APP SETTINGS SAVE
  const saveAppSettings = async (e) => {
    e.preventDefault();
    try {
      let mockupPath = appForm.app_mockup_image || "";
      // If a new file is selected, upload it first
      if (appMockupFile) {
        const uploadData = new FormData();
        uploadData.append('app_mockup_image', appMockupFile);
        const uploadRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}` + '/api/upload-app-mockup', {
          method: 'POST',
          body: uploadData,
        });
        if (!uploadRes.ok) {
          throw new Error('Failed to upload mockup image');
        }
        // Assume the API returns JSON with { path: "storage/..." }
        const uploadJson = await uploadRes.json();
        mockupPath = uploadJson.path || mockupPath;
      }

      // Prepare settings payload as JSON
      const payload = {
        app_section_title: appForm.app_section_title || "",
        app_section_desc: appForm.app_section_desc || "",
        app_store_url: appForm.app_store_url || "",
        play_store_url: appForm.play_store_url || "",
        app_mockup_image: mockupPath,
        app_footer_text: appForm.app_footer_text || "",
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}` + '/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert('✅ Mobile App section updated successfully!');
        setAppMockupFile(null);
        setAppMockupPreview(null);
        loadAllData();
      } else {
        const err = await res.text();
        alert('❌ Failed to save settings: ' + err);
      }
    } catch (e) {
      alert('❌ Error: ' + e.message);
    }
  };

  // Handle mockup image file selection
  const handleAppMockupChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAppMockupFile(file);
      setAppMockupPreview(URL.createObjectURL(file));
    } else {
      setAppMockupFile(null);
      setAppMockupPreview(null);
    }
    // Clear the URL field if a file is chosen
    setAppForm({ ...appForm, app_mockup_image: '' });
  };

  // 8. CONTACT SUBMISSION ACTIONS
  const toggleContactRead = async (contact) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact-submissions/${contact.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_read: !contact.is_read }),
    });
    if (res.ok) {
      loadAllData();
    }
  };

  const deleteContact = async (id) => {
    if (!confirm("Delete contact inquiry?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact-submissions/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Inquiry deleted!");
      loadAllData();
    }
  };

  // --- LOGIN OVERLAY ---
  if (!token) {
    return (
      <>
        <Navbar />
        <main className="max-w-md mx-auto px-6 py-24 flex items-center justify-center min-h-[70vh]">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-dark/5 w-full space-y-6">
            <div className="text-center space-y-2">
              <i className="fas fa-lock text-4xl text-gold animate-pulse"></i>
              <h1 className="font-serif text-2xl font-bold text-dark">Admin Secure Entrance</h1>
              <p className="text-xs text-dark/50">Only authorized academic administrators may proceed.</p>
            </div>

            {loginError && (
              <div className="bg-red-50 text-red-600 text-xs px-4 py-2 rounded-lg border border-red-200">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-dark/70 uppercase">Admin Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gold"
                  placeholder="admin@ecolecouture.com"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-dark/70 uppercase">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gold"
                  placeholder="adminpassword"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-dark text-cream rounded-full py-2.5 text-sm font-bold shadow-lg hover:bg-dark/95 transition"
              >
                Verify Credentials
              </button>
            </form>

            <div className="text-center text-xs text-dark/40 bg-dark/5 py-2.5 rounded-lg">
              <p className="font-semibold text-dark/70">Local Test Mode Info:</p>
              <p>Email: <span className="font-mono text-dark select-all">admin@ecolecouture.com</span></p>
              <p>Password: <span className="font-mono text-dark select-all">adminpassword</span></p>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-dark/10 pb-6">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-dark">École Couture Atelier CMS</h1>
            <p className="text-sm text-dark/50 mt-1">Manage global landing layouts, curriculum modules, student galleries, and settings.</p>
          </div>
          <button
            onClick={handleLogout}
            className="border border-red-200 text-red-600 rounded-full px-5 py-2 text-xs font-semibold hover:bg-red-50 transition flex items-center gap-1.5"
          >
            <i className="fas fa-sign-out-alt"></i> Safe Logout
          </button>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 items-start">
          {/* TAB SIDEBAR */}
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} stats={stats} />

          {/* TAB CONTENT PANEL */}
          <div className="lg:col-span-3 bg-white p-8 rounded-3xl shadow-xl border border-dark/5 min-h-[60vh]">
            {/* T1: HUB */}
            {activeTab === "dashboard" && (
              <div className="space-y-8 animate-fade-in">
                <h3 className="font-serif text-2xl font-bold text-dark">Academic Hub Overview</h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  <div className="bg-cream/30 p-6 rounded-2xl border border-dark/5 space-y-2">
                    <p className="text-xs uppercase font-bold text-dark/50">Signature Modules</p>
                    <p className="text-4xl font-serif font-bold text-gold">{stats.courses}</p>
                    <p className="text-xs text-dark/40">Active online cohorts</p>
                  </div>
                  <div className="bg-cream/30 p-6 rounded-2xl border border-dark/5 space-y-2">
                    <p className="text-xs uppercase font-bold text-dark/50">Magazine Articles</p>
                    <p className="text-4xl font-serif font-bold text-gold">{stats.blogs}</p>
                    <p className="text-xs text-dark/40">Trend forecasting posts</p>
                  </div>
                  <div className="bg-cream/30 p-6 rounded-2xl border border-dark/5 space-y-2">
                    <p className="text-xs uppercase font-bold text-dark/50">Graduate Works</p>
                    <p className="text-4xl font-serif font-bold text-gold">{stats.studentWorks}</p>
                    <p className="text-xs text-dark/40">Runway project galleries</p>
                  </div>
                </div>

                <div className="bg-[#eae2d4] p-6 rounded-2xl border border-gold/10 space-y-3">
                  <h4 className="font-bold text-dark flex items-center gap-2">
                    <i className="fas fa-check-circle text-gold"></i> Live Environment Operational
                  </h4>
                  <p className="text-sm text-dark/70 leading-relaxed">
                    Welcome to the École Couture Atelier dynamic panel! All modifications submitted across these tabs instantly synchronize with the front-end layout, keeping courses, blog columns, FAQ accordion, and testimonial feeds fresh and updated.
                  </p>
                </div>
              </div>
            )}

            {/* T2: BANNER */}
            {activeTab === "banner" && (
              <form onSubmit={saveBanner} className="space-y-5 animate-fade-in">
                <h3 className="font-serif text-2xl font-bold text-dark">Hero Banner Management</h3>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Banner Headline</label>
                    <input
                      type="text"
                      required
                      value={bannerForm.title}
                      onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Discount Tagline</label>
                    <input
                      type="text"
                      value={bannerForm.discount_label}
                      onChange={(e) => setBannerForm({ ...bannerForm, discount_label: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      placeholder="🔥 limited time offer — 45% off"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-dark/70 uppercase">Subtext Description</label>
                  <textarea
                    rows="3"
                    required
                    value={bannerForm.subtitle}
                    onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                    className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none"
                  ></textarea>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Banner Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBannerChange}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-1.5 text-xs focus:outline-none"
                    />
                  </div>
                  {bannerForm.image_path && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-dark/70 uppercase">Current Image Preview</p>
                      <img
                        src={bannerForm.image_path.startsWith("http") ? bannerForm.image_path : `${process.env.NEXT_PUBLIC_API_URL}${bannerForm.image_path}`}
                        alt="Current Banner"
                        className="h-16 w-auto rounded-lg object-cover border border-dark/10 shadow-sm"
                      />
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-4 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Sale Price</label>
                    <input
                      type="text"
                      value={bannerForm.sale_price}
                      onChange={(e) => setBannerForm({ ...bannerForm, sale_price: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      placeholder="$497"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Original Price</label>
                    <input
                      type="text"
                      value={bannerForm.original_price}
                      onChange={(e) => setBannerForm({ ...bannerForm, original_price: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      placeholder="$890"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-semibold text-dark/70 uppercase">CTA Button Text</label>
                    <input
                      type="text"
                      value={bannerForm.button_text}
                      onChange={(e) => setBannerForm({ ...bannerForm, button_text: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      placeholder="Secure spot — 45% OFF"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-gold text-dark rounded-full px-8 py-2.5 text-sm font-bold shadow-md hover:bg-[#b0884b] transition"
                >
                  Save Layout Changes
                </button>
              </form>
            )}

            {/* T3: COURSES */}
            {activeTab === "courses" && (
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
                      <input
                        type="text"
                        required
                        value={courseForm.title}
                        onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Category Group</label>
                      <input
                        type="text"
                        required
                        value={courseForm.category}
                        onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                        placeholder="Couture, Digital, Business"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Sale Price ($)</label>
                      <input
                        type="text"
                        required
                        value={courseForm.price}
                        onChange={(e) => setCourseForm({ ...courseForm, price: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Original Price ($)</label>
                      <input
                        type="text"
                        value={courseForm.original_price}
                        onChange={(e) => setCourseForm({ ...courseForm, original_price: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Cohort Duration</label>
                      <input
                        type="text"
                        value={courseForm.duration}
                        onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                        placeholder="6 Weeks"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-dark/50 uppercase">Brief Description</label>
                    <textarea
                      rows="2"
                      required
                      value={courseForm.description}
                      onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                      className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2 text-sm focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Course Cover Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCourseChange}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-1.5 text-xs focus:outline-none"
                      />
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
                        <img
                          src={selectedCourse.cover_image.startsWith("http") ? selectedCourse.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${selectedCourse.cover_image}`}
                          alt="Current Cover"
                          className="h-12 w-auto rounded object-cover border border-dark/10 shadow-sm"
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">FontAwesome Icon</label>
                      <input
                        type="text"
                        value={courseForm.icon}
                        onChange={(e) => setCourseForm({ ...courseForm, icon: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Discount Percent Tag</label>
                      <input
                        type="text"
                        value={courseForm.discount_percent}
                        onChange={(e) => setCourseForm({ ...courseForm, discount_percent: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                        placeholder="-40%"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-dark/50 uppercase">Course Syllabus (Comma-separated topics)</label>
                    <input
                      type="text"
                      required
                      value={courseForm.syllabus}
                      onChange={(e) => setCourseForm({ ...courseForm, syllabus: e.target.value })}
                      className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      placeholder="Draping foundation, Pattern slicing, Fabric weight rules"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-dark/50 uppercase">Buy Now Link</label>
                    <input
                      type="text"
                      value={courseForm.buy_link}
                      onChange={(e) => setCourseForm({ ...courseForm, buy_link: e.target.value })}
                      className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      placeholder="https://eojlev.courses.store/801839"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition"
                    >
                      {selectedCourse ? "Update Module" : "Publish Course"}
                    </button>
                    {selectedCourse && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCourse(null);
                          setCourseForm({
                            title: "", description: "", price: "", original_price: "",
                            discount_percent: "", duration: "", category: "", icon: "fas fa-vector-square", syllabus: ""
                          });
                        }}
                        className="border border-dark/30 rounded-full px-6 py-2 text-xs font-medium hover:bg-dark hover:text-cream transition"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>

                {/* Courses list */}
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
                            <p className="text-xs text-dark/40">{c.category} · ${c.price}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedCourse(c);
                              // Convert syllabus list to simple string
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
                            }}
                            className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteCourse(c.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* T4: BLOGS */}
            {activeTab === "blogs" && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-2xl font-bold text-dark">Editorial Magazine</h3>
                  <button
                    onClick={() => {
                      setSelectedBlog(null);
                      setBlogFile(null);
                      setBlogPreview(null);
                      setBlogForm({ title: "", category: "DESIGN TRENDS", excerpt: "", content: "", read_time: "5 min read" });
                    }}
                    className="bg-dark text-cream rounded-full px-4 py-1.5 text-xs font-bold hover:bg-dark/80 transition"
                  >
                    + Add New Article
                  </button>
                </div>

                <form onSubmit={saveBlog} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
                  <h4 className="font-bold text-sm text-dark">{selectedBlog ? `Edit Article: ${selectedBlog.title}` : "Draft Editorial Column"}</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Article Title</label>
                      <input
                        type="text"
                        required
                        value={blogForm.title}
                        onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Category</label>
                      <input
                        type="text"
                        required
                        value={blogForm.category}
                        onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                        placeholder="DESIGN TRENDS, TECHNOLOGY, CAREER"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Excerpt / Intro Summary</label>
                      <input
                        type="text"
                        required
                        value={blogForm.excerpt}
                        onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Read Time</label>
                      <input
                        type="text"
                        value={blogForm.read_time}
                        onChange={(e) => setBlogForm({ ...blogForm, read_time: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                        placeholder="5 min read"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-dark/50 uppercase">Article Content</label>
                    <textarea
                      rows="6"
                      required
                      value={blogForm.content}
                      onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                      className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Cover Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleBlogChange}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-1.5 text-xs focus:outline-none"
                      />
                    </div>
                    {blogPreview && (
                      <div className="space-y-1 mt-2">
                        <label className="text-[10px] font-bold text-dark/50 uppercase">Preview</label>
                        <div className="flex items-center">
                          <img src={blogPreview} alt="Blog Preview" className="h-12 w-auto rounded object-cover border border-dark/10 shadow-sm mr-2" />
                          <button type="button" onClick={() => { setBlogFile(null); setBlogPreview(null); }} className="text-red-600 hover:text-red-800">✕</button>
                        </div>
                      </div>
                    )}
                    {selectedBlog && selectedBlog.cover_image && (
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-dark/50 uppercase">Current Cover Image</label>
                        <img
                          src={selectedBlog.cover_image.startsWith("http") ? selectedBlog.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${selectedBlog.cover_image}`}
                          alt="Current Cover"
                          className="h-12 w-auto rounded object-cover border border-dark/10 shadow-sm"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition"
                    >
                      {selectedBlog ? "Update Article" : "Publish Article"}
                    </button>
                    {selectedBlog && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBlog(null);
                          setBlogFile(null);
                          setBlogPreview(null);
                          setBlogForm({ title: "", category: "DESIGN TRENDS", excerpt: "", content: "", read_time: "5 min read" });
                        }}
                        className="border border-dark/30 rounded-full px-6 py-2 text-xs font-medium hover:bg-dark hover:text-cream transition"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                {/* Blogs list */}
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-dark uppercase tracking-wider">Published Articles</h4>
                  <div className="divide-y divide-dark/5">
                    {blogs.map((b) => (
                      <div key={b.id} className="py-4 flex justify-between items-center gap-4">
                        <div>
                          <h5 className="font-bold text-sm text-dark line-clamp-1">{b.title}</h5>
                          <p className="text-xs text-dark/40">{b.category} · {b.read_time}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedBlog(b);
                              setBlogForm({
                                title: b.title,
                                category: b.category,
                                excerpt: b.excerpt || "",
                                content: b.content,
                                read_time: b.read_time || "5 min read",
                              });
                            }}
                            className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteBlog(b.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* T5: FOUNDER STORY */}
            {activeTab === "founder" && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-dark">Founder Story Video</h3>
                  <p className="text-sm text-dark/50 mt-1">
                    Paste a YouTube embed URL below. This video will appear in the &quot;Founder Story&quot; section on the homepage.
                  </p>
                </div>

                <form
                  onSubmit={saveSettings}
                  className="bg-cream/20 p-8 rounded-2xl border border-dark/5 space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-dark/60 uppercase tracking-wider">
                      Founder Video Embed URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.youtube.com/embed/XXXXXXXXXXX"
                      value={settingsForm.founder_video_url || ""}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, founder_video_url: e.target.value })
                      }
                      className="w-full bg-white border border-dark/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 transition"
                    />
                    <p className="text-xs text-dark/40 pl-2">
                      Example: <span className="font-mono">https://www.youtube.com/embed/6bJ5XYTvUcc</span>
                    </p>
                  </div>

                  {/* Live preview */}
                  {settingsForm.founder_video_url && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-dark/50 uppercase">Live Preview</p>
                      <div className="relative rounded-2xl overflow-hidden shadow-lg border-4 border-gold/20">
                        <iframe
                          className="w-full aspect-video"
                          src={settingsForm.founder_video_url}
                          title="Founder Story Preview"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                  )}

                  {!settingsForm.founder_video_url && (
                    <div className="bg-dark/3 border border-dashed border-dark/15 rounded-2xl h-48 flex flex-col items-center justify-center gap-3 text-dark/30">
                      <i className="fas fa-video text-4xl text-gold/40"></i>
                      <p className="text-sm font-semibold">No video URL set yet</p>
                      <p className="text-xs">Enter a YouTube embed URL above to preview it here</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="bg-gold text-dark rounded-full px-8 py-2.5 text-sm font-bold shadow-md hover:bg-[#b0884b] transition flex items-center gap-2"
                  >
                    <i className="fas fa-save"></i> Save Founder Video
                  </button>
                </form>
              </div>
            )}

            {/* T5.5: SHORT VIDEOS */}
            {activeTab === "short-videos" && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-2xl font-bold text-dark">Short Videos (Reels)</h3>
                  <button
                    onClick={() => {
                      setSelectedShortVideo(null);
                      setShortVideoFile(null);
                      setShortVideoPreview(null);
                      setShortVideoForm({ tag_name: "LIVE", tag_color: "bg-pink-500", order: 1, video_path: "" });
                    }}
                    className="bg-dark text-cream rounded-full px-4 py-1.5 text-xs font-bold hover:bg-dark/80 transition"
                  >
                    + Add Short Video
                  </button>
                </div>

                <form onSubmit={saveShortVideo} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
                  <h4 className="font-bold text-sm text-dark">{selectedShortVideo ? "Edit Short Video" : "Upload New Short Video"}</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Tag Name</label>
                      <input
                        type="text"
                        value={shortVideoForm.tag_name}
                        onChange={(e) => setShortVideoForm({ ...shortVideoForm, tag_name: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                        placeholder="e.g. LIVE, REVIEW, EVENT"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Tag Color Class</label>
                      <input
                        type="text"
                        value={shortVideoForm.tag_color}
                        onChange={(e) => setShortVideoForm({ ...shortVideoForm, tag_color: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                        placeholder="e.g. bg-pink-500, bg-green-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Order</label>
                      <input
                        type="number"
                        value={shortVideoForm.order}
                        onChange={(e) => setShortVideoForm({ ...shortVideoForm, order: parseInt(e.target.value) })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Video File Upload</label>
                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleShortVideoChange}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-1.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">OR Video URL</label>
                      <input
                        type="text"
                        value={shortVideoForm.video_path || ""}
                        onChange={(e) => setShortVideoForm({ ...shortVideoForm, video_path: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                        placeholder="https://..."
                      />
                    </div>
                  </div>

                  {(shortVideoPreview || shortVideoForm.video_path) && (
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-dark/50 uppercase">Current Video Preview</p>
                       <video 
                          src={shortVideoPreview || (shortVideoForm.video_path?.startsWith("http") ? shortVideoForm.video_path : `${process.env.NEXT_PUBLIC_API_URL}${shortVideoForm.video_path}`)}
                          className="h-32 rounded-lg"
                          controls
                       ></video>
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition"
                    >
                      Save Short Video
                    </button>
                    {selectedShortVideo && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedShortVideo(null);
                          setShortVideoFile(null);
                          setShortVideoPreview(null);
                          setShortVideoForm({ tag_name: "LIVE", tag_color: "bg-pink-500", order: 1, video_path: "" });
                        }}
                        className="border border-dark/30 rounded-full px-6 py-2 text-xs font-medium hover:bg-dark hover:text-cream transition"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                {/* Video List */}
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-dark uppercase tracking-wider">Current Videos</h4>
                  <div className="divide-y divide-dark/5">
                    {shortVideos.map((v) => (
                      <div key={v.id} className="py-4 flex justify-between items-center gap-4">
                        <div className="flex items-center gap-4">
                          <video src={v.video_path.startsWith("http") ? v.video_path : `${process.env.NEXT_PUBLIC_API_URL}${v.video_path}`} className="h-12 w-12 object-cover rounded-md" />
                          <div>
                            <span className={`text-[10px] uppercase font-bold text-white px-2 py-0.5 rounded-full ${v.tag_color}`}>{v.tag_name}</span>
                            <p className="text-xs text-dark/40 mt-1">Order: {v.order}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedShortVideo(v);
                              setShortVideoFile(null);
                              setShortVideoPreview(null);
                              setShortVideoForm({
                                tag_name: v.tag_name,
                                tag_color: v.tag_color,
                                order: v.order,
                                video_path: v.video_path,
                              });
                            }}
                            className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteShortVideo(v.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {/* T6: TESTIMONIALS */}
            {activeTab === "testimonials" && (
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
                      <input
                        type="text"
                        required
                        value={testimonialForm.student_name}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, student_name: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Role / Design Label</label>
                      <input
                        type="text"
                        required
                        value={testimonialForm.role}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                        placeholder="Fashion Designer, NYC"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Rating Star (1-5)</label>
                      <input
                        type="number"
                        min="1"
                        max="5"
                        required
                        value={testimonialForm.rating}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: parseInt(e.target.value) })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-dark/50 uppercase">Review Feedback</label>
                    <textarea
                      rows="2"
                      required
                      value={testimonialForm.review}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, review: e.target.value })}
                      className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2 text-sm focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition"
                    >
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

                {/* Testimonial List */}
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
                              setTestimonialForm({
                                student_name: t.student_name,
                                role: t.role,
                                review: t.review,
                                rating: t.rating,
                              });
                            }}
                            className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteTestimonial(t.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* T7: FAQS */}
            {activeTab === "faqs" && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-2xl font-bold text-dark">Syllabus Accordion FAQs</h3>
                  <button
                    onClick={() => {
                      setSelectedFaq(null);
                      setFaqForm({ question: "", answer: "", order: 1 });
                    }}
                    className="bg-dark text-cream rounded-full px-4 py-1.5 text-xs font-bold hover:bg-dark/80 transition"
                  >
                    + Add FAQ
                  </button>
                </div>

                <form onSubmit={saveFaq} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
                  <h4 className="font-bold text-sm text-dark">{selectedFaq ? "Edit FAQ" : "Publish FAQ Question"}</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-1 md:col-span-2">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Question</label>
                      <input
                        type="text"
                        required
                        value={faqForm.question}
                        onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-dark/50 uppercase">Display Order (int)</label>
                      <input
                        type="number"
                        required
                        value={faqForm.order}
                        onChange={(e) => setFaqForm({ ...faqForm, order: parseInt(e.target.value) })}
                        className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-dark/50 uppercase">Answer</label>
                    <textarea
                      rows="3"
                      required
                      value={faqForm.answer}
                      onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                      className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2 text-sm focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition"
                    >
                      Save FAQ
                    </button>
                    {selectedFaq && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFaq(null);
                          setFaqForm({ question: "", answer: "", order: 1 });
                        }}
                        className="border border-dark/30 rounded-full px-6 py-2 text-xs font-medium hover:bg-dark hover:text-cream transition"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                {/* FAQ List */}
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-dark uppercase tracking-wider">Accordion List</h4>
                  <div className="divide-y divide-dark/5">
                    {faqs.map((f) => (
                      <div key={f.id} className="py-4 flex justify-between items-center gap-4">
                        <div>
                          <h5 className="font-bold text-sm text-dark">{f.question}</h5>
                          <p className="text-xs text-dark/40">Display Priority: #{f.order}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedFaq(f);
                              setFaqForm({
                                question: f.question,
                                answer: f.answer,
                                order: f.order,
                              });
                            }}
                            className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteFaq(f.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* T8: CONTACTS */}
            {activeTab === "contacts" && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="font-serif text-2xl font-bold text-dark">Learner Inquiry Inbox</h3>

                {contacts.length === 0 ? (
                  <div className="text-center py-12 text-dark/40">
                    <i className="fas fa-envelope-open text-3xl text-gold block mb-2"></i>
                    <p>No messages received yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {contacts.map((c) => (
                      <div
                        key={c.id}
                        className={`p-6 rounded-2xl border transition shadow-sm ${c.is_read
                          ? "bg-white border-dark/5"
                          : "bg-gold/5 border-gold/30"
                          }`}
                      >
                        <div className="flex justify-between items-start gap-4 flex-wrap">
                          <div>
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${c.is_read ? "bg-dark/5 text-dark/40" : "bg-gold text-dark"
                              }`}>
                              {c.is_read ? "Read" : "New Inquiry"}
                            </span>
                            <h4 className="font-serif text-lg font-bold text-dark mt-2">{c.subject || "No Subject"}</h4>
                            <p className="text-xs font-semibold text-dark/60 mt-1">
                              From: {c.name} (<span className="underline select-all">{c.email}</span>)
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => toggleContactRead(c)}
                              className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3 py-1 text-xs font-bold transition"
                            >
                              {c.is_read ? "Mark Unread" : "Mark Read"}
                            </button>
                            <button
                              onClick={() => deleteContact(c.id)}
                              className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3 py-1 text-xs font-bold transition"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-dark/80 mt-4 leading-relaxed bg-cream/10 p-4 rounded-xl border border-dark/5 select-text">
                          {c.message}
                        </p>
                        <p className="text-[10px] text-dark/30 mt-3 text-right">
                          Submitted on {new Date(c.created_at).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* T9: SETTINGS */}
            {activeTab === "settings" && (
              <form onSubmit={saveSettings} className="space-y-6 animate-fade-in">
                <h3 className="font-serif text-2xl font-bold text-dark">Atelier Profile Settings</h3>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Company Name</label>
                    <input
                      type="text"
                      required
                      value={settingsForm.company_name}
                      onChange={(e) => setSettingsForm({ ...settingsForm, company_name: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Global Campus Location</label>
                    <input
                      type="text"
                      required
                      value={settingsForm.address}
                      onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Contact Email</label>
                    <input
                      type="email"
                      required
                      value={settingsForm.email}
                      onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Inquiry Hotline</label>
                    <input
                      type="text"
                      required
                      value={settingsForm.phone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5 border-t border-dark/5 pt-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Instagram Link</label>
                    <input
                      type="text"
                      value={settingsForm.instagram_url}
                      onChange={(e) => setSettingsForm({ ...settingsForm, instagram_url: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Youtube Channel</label>
                    <input
                      type="text"
                      value={settingsForm.youtube_url}
                      onChange={(e) => setSettingsForm({ ...settingsForm, youtube_url: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Tiktok Profile</label>
                    <input
                      type="text"
                      value={settingsForm.tiktok_url}
                      onChange={(e) => setSettingsForm({ ...settingsForm, tiktok_url: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-dark/70 uppercase">Linkedin School Page</label>
                    <input
                      type="text"
                      value={settingsForm.linkedin_url}
                      onChange={(e) => setSettingsForm({ ...settingsForm, linkedin_url: e.target.value })}
                      className="w-full bg-cream/30 border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-dark/5 pt-6">
                  <label className="text-xs font-semibold text-dark/70 uppercase">About Us Dynamic Content</label>
                  <textarea
                    rows="3"
                    required
                    value={settingsForm.about_us_content}
                    onChange={(e) => setSettingsForm({ ...settingsForm, about_us_content: e.target.value })}
                    className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-gold text-dark rounded-full px-8 py-2.5 text-sm font-bold shadow-md hover:bg-[#b0884b] transition"
                >
                  Save Company Profile
                </button>
              </form>
            )}

            {/* MOBILE APP TAB */}
            {activeTab === "mobile-app" && (
              <MobileAppTab initialData={settings} onSaveSuccess={loadAllData} />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
