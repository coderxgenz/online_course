import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShortVideoCard from "@/components/ShortVideoCard";
import FAQAccordionClient from "@/components/FAQAccordionClient";
import VideoSlider from "@/components/VideoSlider";

export default async function Home() {
  // 1. ALL DATA IS FETCHED ON THE SERVER NOW (NO useEffect DELAY!)
  const [
    bannersData,
    coursesData,
    worksData,
    testimonialsData,
    faqsData,
    blogsData,
    settingsData,
    shortVideosData,
    reviewVideosData,
  ] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/banners`, { next: { revalidate: 60 } }).then((res) => res.json()),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/courses`, { next: { revalidate: 60 } }).then((res) => res.json()),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/student-works`, { next: { revalidate: 60 } }).then((res) => res.json()),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/testimonials`, { next: { revalidate: 60 } }).then((res) => res.json()),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/faqs`, { next: { revalidate: 60 } }).then((res) => res.json()),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs`, { next: { revalidate: 60 } }).then((res) => res.json()),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings`, { next: { revalidate: 60 } }).then((res) => res.json()).catch(() => null),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/short-videos`, { next: { revalidate: 60 } }).then((res) => res.json()).catch(() => []),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/review-videos`, { next: { revalidate: 60 } }).then((res) => res.json()).catch(() => []),
  ]);

  const banner = bannersData && bannersData.length > 0
    ? bannersData.find((b) => b.is_active) || bannersData[0]
    : {
      title: "Master the Art of Fashion Design Online",
      subtitle: "Learn draping, digital sketching, pattern making & industry secrets from global designers. Flexible, self-paced, career-ready.",
      image_path: "https://placehold.co/600x500/f4efe3/c59d5f?text=Fashion+Sketch+%26+Drape",
      sale_price: "₹4970",
      original_price: "₹8900",
      discount_label: "🔥 limited time offer — 45% off",
      button_text: "Secure spot — 45% OFF",
    };

  const courses = coursesData || [];
  const studentWorks = worksData || [];
  const testimonials = testimonialsData || [];
  const faqs = faqsData || [];
  const blogs = blogsData || [];
  const shortVideos = shortVideosData || [];
  const founderVideoUrl = settingsData?.founder_video_url || "";
  const reviewVideos = reviewVideosData || [];

  // Build logo URL on server so Navbar gets it instantly (no client-side flash)
  const logoUrl = settingsData?.logo_image
    ? (settingsData.logo_image.startsWith("http")
      ? settingsData.logo_image
      : `${process.env.NEXT_PUBLIC_API_URL}${settingsData.logo_image}`)
    : null;

  const appSettings = {
    app_store_url: settingsData?.app_store_url || "",
    play_store_url: settingsData?.play_store_url || "",
    app_mockup_image: settingsData?.app_mockup_image || "",
    app_section_title: settingsData?.app_section_title || "Learn on the go with our mobile app",
    app_section_desc: settingsData?.app_section_desc || "Access digital sketching resources, critique feeds, live streaming runway events, and off-line video lessons right from your iOS or Android device.",
    app_footer_text: settingsData?.app_footer_text || "Scan QR in your dashboard to download — 4.9 ★ learner rating",
  };

  return (
    <>
      <Header logoUrl={logoUrl} />

      {/* HERO BANNER */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-20 animate-fade-in">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            {banner.discount_label && (
              <span className="bg-gold/20 text-gold font-bold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full inline-block border border-gold/30">
                {banner.discount_label}
              </span>
            )}
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-dark">
              {banner.title.split("<br>").map((item, key) => (
                <span key={key}>
                  {item}
                  <br />
                </span>
              ))}
            </h2>
            <p className="text-dark/70 text-lg max-w-xl">{banner.subtitle}</p>
            <div className="flex items-baseline gap-4 flex-wrap">
              <span className="text-3xl font-bold text-gold">{banner.sale_price}</span>
              {banner.original_price && (
                <span className="text-xl line-through text-dark/40">{banner.original_price}</span>
              )}
              <span className="bg-dark/5 px-3 py-1 rounded-full text-sm font-medium"> + free portfolio kit</span>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                className="bg-dark text-cream px-8 py-3 rounded-full font-bold flex items-center gap-2 shadow-xl hover:bg-dark/90 transition transform hover:-translate-y-0.5"
              >
                <i className="fas fa-shopping-bag"></i> {banner.button_text || "Enroll Now"}
              </button>
              <a
                href="#student-showcase"
                className="border border-dark/30 px-8 py-3 rounded-full font-medium hover:bg-dark hover:text-cream transition flex items-center justify-center gap-2"
              >
                <i className="fas fa-play-circle"></i> Watch Showcase
              </a>
            </div>
            <p className="text-sm text-dark/50 flex items-center gap-2">
              <i className="fas fa-users text-gold"></i> 5,200+ active learners · 14-day money-back guarantee
            </p>
          </div>
          <div className="flex-1 relative w-full">
            <div className="bg-[#e2d8cb] rounded-[3rem] overflow-hidden shadow-2xl transition hover:scale-[1.01] duration-300">
              <Image
                src={banner.image_path ? (banner.image_path.startsWith("http") ? banner.image_path : `${process.env.NEXT_PUBLIC_API_URL}${banner.image_path}`) : "https://placehold.co/600x500/f4efe3/c59d5f?text=Fashion+Sketch+%26+Drape"}
                alt="Fashion Design Course Illustration"
                width={600}
                height={500}
                priority // EAGER LOAD HERO IMAGE!
                placeholder="blur" // SHOW BLUR PLACEHOLDER INSTANTLY
                blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iI2U5ZTVlOSIvPjwvc3ZnPg=="
                className="w-full h-auto object-cover mix-blend-multiply min-h-[300px]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 to-transparent pointer-events-none"></div>
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl p-4 shadow-lg hidden md:flex items-center gap-3 border border-dark/5">
              <i className="fas fa-star text-gold text-xl animate-pulse"></i>
              <span className="font-bold text-sm">#1 Fashion Institute Online</span>
            </div>
          </div>
        </div>
      </section>

      {/* USP STATS HIGHLIGHT */}
      <section className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 -mt-8 md:-mt-12 mb-16">
        <div className="bg-gradient-to-r from-gold via-[#dfb87b] to-gold rounded-[2rem] shadow-[0_20px_50px_rgba(197,157,95,0.25)] p-6 md:p-8 border-2 border-white/40 relative overflow-hidden transform hover:-translate-y-1 transition-transform duration-500">
          {/* Subtle light reflection */}
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20 rounded-full blur-2xl -translate-y-1/2"></div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            {/* Title Area */}
            <div className="md:w-1/4 text-center md:text-left border-b md:border-b-0 md:border-r border-dark/10 pb-4 md:pb-0 md:pr-6 shrink-0">
              <h3 className="font-serif text-2xl md:text-3xl text-dark font-extrabold leading-tight">Our Trusted<br className="hidden md:block" /> Numbers</h3>
            </div>

            {/* Stats Area */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full">
              <div className="text-center group">
                <h4 className="text-4xl md:text-5xl font-black text-dark tracking-tighter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">18<span className="text-white text-3xl">+</span></h4>
                <p className="text-dark/70 text-[10px] sm:text-xs font-extrabold uppercase tracking-widest mt-1">Years Exp.</p>
              </div>
              <div className="text-center group">
                <h4 className="text-4xl md:text-5xl font-black text-dark tracking-tighter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">1L<span className="text-white text-3xl">+</span></h4>
                <p className="text-dark/70 text-[10px] sm:text-xs font-extrabold uppercase tracking-widest mt-1">Students</p>
              </div>
              <div className="text-center group">
                <h4 className="text-4xl md:text-5xl font-black text-dark tracking-tighter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">5.0<span className="text-white text-3xl">★</span></h4>
                <p className="text-dark/70 text-[10px] sm:text-xs font-extrabold uppercase tracking-widest mt-1">Rating</p>
              </div>
              <div className="text-center group">
                <h4 className="text-4xl md:text-5xl font-black text-dark tracking-tighter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">100<span className="text-white text-3xl">%</span></h4>
                <p className="text-dark/70 text-[10px] sm:text-xs font-extrabold uppercase tracking-widest mt-1">Certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - HIGHLIGHTED UI */}
      <section className="py-12 md:py-16 relative overflow-hidden mt-8 border-y border-dark/10">
        <div className="absolute inset-0 bg-dark text-cream"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 relative z-10 space-y-12">
          
          {/* Top Row: Heading & Trust Elements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/30 text-gold text-xs font-bold uppercase tracking-widest mb-6">
                Why choose us
              </div>
              <h3 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-cream">
                Where creativity meets <br className="hidden md:block" /> couture excellence.
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Students Avatar UI */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:bg-white/10 transition backdrop-blur-sm">
                <div className="flex -space-x-3 shrink-0">
                  <img className="w-10 h-10 rounded-full border-2 border-dark object-cover" src="https://i.pravatar.cc/150?img=47" alt="Student" />
                  <img className="w-10 h-10 rounded-full border-2 border-dark object-cover" src="https://i.pravatar.cc/150?img=32" alt="Student" />
                  <img className="w-10 h-10 rounded-full border-2 border-dark object-cover" src="https://i.pravatar.cc/150?img=12" alt="Student" />
                </div>
                <div>
                  <h4 className="font-bold text-cream text-lg leading-none">1L+</h4>
                  <p className="text-gold text-[10px] font-bold uppercase tracking-wider mt-1">Active Students</p>
                </div>
              </div>

              {/* App Store Rating UI */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:bg-white/10 transition backdrop-blur-sm">
                <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-dark shrink-0">
                  <i className="fas fa-star"></i>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-cream text-lg leading-none">5.0</h4>
                    <div className="flex text-gold text-[10px]">
                      <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-cream/60 text-[10px] font-bold uppercase tracking-wider mt-1">
                    <i className="fab fa-google-play text-green-400 text-xs"></i>
                    <i className="fab fa-apple text-cream text-xs"></i>
                    App Rating
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: The 3 Features in a Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 backdrop-blur-md group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              <div className="w-14 h-14 rounded-2xl bg-gold/20 text-gold flex items-center justify-center text-2xl mb-6 border border-gold/30 group-hover:bg-gold group-hover:text-dark transition-colors relative z-10">
                <i className="fas fa-palette"></i>
              </div>
              <h4 className="font-bold text-cream text-xl relative z-10">Industry-led curriculum</h4>
              <p className="text-cream/60 mt-3 leading-relaxed relative z-10">
                Courses crafted by ex-Burberry, Dior & Central Saint Martins mentors. Real-world runway projects.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 backdrop-blur-md group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              <div className="w-14 h-14 rounded-2xl bg-gold/20 text-gold flex items-center justify-center text-2xl mb-6 border border-gold/30 group-hover:bg-gold group-hover:text-dark transition-colors relative z-10">
                <i className="fas fa-laptop-code"></i>
              </div>
              <h4 className="font-bold text-cream text-xl relative z-10">Virtual atelier + 3D</h4>
              <p className="text-cream/60 mt-3 leading-relaxed relative z-10">
                Access to CLO 3D licenses, Procreate mockups, dynamic pattern libraries & live masterclasses.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 backdrop-blur-md group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              <div className="w-14 h-14 rounded-2xl bg-gold/20 text-gold flex items-center justify-center text-2xl mb-6 border border-gold/30 group-hover:bg-gold group-hover:text-dark transition-colors relative z-10">
                <i className="fas fa-certificate"></i>
              </div>
              <h4 className="font-bold text-cream text-xl relative z-10">Global certification</h4>
              <p className="text-cream/60 mt-3 leading-relaxed relative z-10">
                Receive accredited École Couture diploma + premium graduate portfolio review + career networking.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SIGNATURE COURSES SECTION */}
      <section id="courses" className="bg-[#eae2d4] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase">on sale now</span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold mt-1">Signature online courses</h3>
            <p className="text-dark/60 max-w-xl mx-auto mt-2">
              Intensive, mentor-guided modules designed to fit your creative career schedule.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all duration-300 flex flex-col"
              >
                <div className="bg-[#ddcfbc] flex items-center justify-center relative overflow-hidden">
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
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-serif text-xl font-bold">{course.title}</h4>
                      {course.discount_percent && (
                        <span className="bg-gold/20 text-gold text-xs font-bold px-2 py-1 rounded-full">
                          {course.discount_percent}
                        </span>
                      )}
                    </div>
                    <p className="text-dark/60 text-sm mt-2 line-clamp-3">{course.description}</p>
                    {course.duration && (
                      <div className="mt-2 text-xs text-dark/40 flex items-center gap-1">
                        <i className="far fa-clock"></i> Duration: {course.duration}
                      </div>
                    )}
                  </div>
                  <div className="mt-5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-gold">₹{course.price}</span>
                      {course.original_price && (
                        <span className="line-through text-dark/40 text-sm">₹{course.original_price}</span>
                      )}
                    </div>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="w-full mt-4 block text-center border border-gold/60 rounded-full py-2 font-semibold hover:bg-gold hover:text-dark transition text-sm"
                    >
                      Learn & Enroll →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/courses"
              className="bg-dark text-cream px-8 py-3 rounded-full font-semibold hover:bg-dark/80 transition inline-block text-sm"
            >
              Browse all 20+ courses →
            </Link>
          </div>
        </div>
      </section>

      {/* FOUNDER STORY / JOSH TALK SECTION */}
      <section id="founder-story" className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <span className="text-gold font-semibold uppercase text-sm tracking-wider">Founder Story</span>
            <h3 className="font-serif text-4xl font-bold leading-tight">
              Real struggles, real success<span className="text-gold">.</span>
            </h3>
            <p className="text-dark/70 text-lg">
              Watch Josh's candid conversation about the real journey — the doubts, the setbacks, and how Nisha built her own fashion career from scratch. This is the story behind the institute.
            </p>
            <ul className="space-y-3 pt-2">
              <li className="flex items-start gap-3 text-sm text-dark/80">
                <i className="fas fa-fire text-gold mt-0.5"></i>
                <span>How Nisha overcame societal pressure to start her own fashion label</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-dark/80">
                <i className="fas fa-heart text-gold mt-0.5"></i>
                <span>The turning point that changed everything — from zero to ₹20L/month</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-dark/80">
                <i className="fas fa-star text-gold mt-0.5"></i>
                <span>Why this institute exists — to give every aspiring designer a real shot</span>
              </li>
            </ul>
          </div>
          <div className="flex-1 w-full">
            {founderVideoUrl ? (
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-gold/20">
                <iframe
                  className="w-full aspect-video"
                  src={founderVideoUrl}
                  title="Founder Josh Talk — Nisha's Story"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-[#cfc2ae] to-[#b8a99a] h-72 lg:h-96 rounded-2xl flex flex-col items-center justify-center shadow-xl gap-4">
                <i className="fas fa-play-circle text-6xl text-gold opacity-80"></i>
                <p className="text-dark/60 text-sm font-semibold">Founder video coming soon</p>
                <p className="text-dark/40 text-xs">Add URL in Admin → Settings</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SHORT VIDEOS / REELS SECTION */}
      {shortVideos.length > 0 && (
        <section id="short-videos" className="bg-[#eae2d4] py-16 md:py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="text-center mb-12">
              <span className="text-gold font-semibold uppercase text-sm tracking-wider">Behind the scenes</span>
              <h3 className="font-serif text-3xl md:text-4xl font-bold mt-2 text-dark">Live. Events. Reviews.</h3>
              <p className="text-dark/60 mt-2 max-w-xl mx-auto">Real moments from our community — live classes, milestone events, and honest student reviews.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {shortVideos.slice(0, 3).map((vid, idx) => (
                <ShortVideoCard key={vid.id} vid={vid} idx={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* INFINITE VIDEO SLIDER (STUDENT REVIEWS & FASHION SHOWS) */}
      {reviewVideos.length > 0 && (
        <section className="bg-dark text-cream py-20 overflow-hidden relative border-y border-gold/10">
          <div className="absolute top-1/2 left-0 w-full h-[500px] bg-gold/5 blur-[120px] pointer-events-none -translate-y-1/2"></div>
          <div className="relative z-10 space-y-12">
            <div className="text-center px-6 md:px-12 lg:px-20 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest mb-6">
                Real Impact
              </div>
              <h3 className="font-serif text-3xl md:text-5xl font-bold">See it to believe it.</h3>
              <p className="text-cream/60 mt-4 max-w-xl mx-auto">Student runway shows and unfiltered reviews. Hover over any video to listen.</p>
            </div>

            <div className="space-y-6 flex flex-col items-center w-full">
              <div className="w-[110vw] max-w-[2000px] -ml-[5vw]">
                <VideoSlider videos={reviewVideos.filter(v => v.type === "fashion_show")} direction="left" apiUrl={process.env.NEXT_PUBLIC_API_URL} />
              </div>
              <div className="w-[110vw] max-w-[2000px] -ml-[5vw]">
                <VideoSlider videos={reviewVideos.filter(v => v.type === "student_review")} direction="right" apiUrl={process.env.NEXT_PUBLIC_API_URL} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS SECTION */}
      <section className="bg-dark/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <i className="fas fa-quote-left text-gold text-3xl opacity-50 block mb-2"></i>
            <h3 className="font-serif text-3xl md:text-4xl font-bold">Trusted by future icons</h3>
            <p className="text-dark/60 mt-1">Over 9,000+ designers launched their global fashion careers with us</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div key={test.id} className="bg-white p-8 rounded-2xl shadow-sm border border-white/40 flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="flex text-gold mb-4">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <i key={i} className="fas fa-star text-sm"></i>
                    ))}
                  </div>
                  <p className="italic text-dark/80 text-sm leading-relaxed">&quot;{test.review}&quot;</p>
                </div>
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-dark/5">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-xs uppercase">
                    {test.student_name.slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-dark">{test.student_name}</p>
                    <p className="text-xs text-dark/50">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE APP SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-24">
        <div className="bg-dark text-cream rounded-[3rem] p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 border border-gold/20 shadow-[0_20px_50px_rgba(0,0,0,0.2)] relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>

          <div className="flex-1 space-y-8 relative z-10">
            <div className="inline-flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full border border-white/20 backdrop-blur-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Available Now</span>
            </div>

            <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {appSettings.app_section_title}
            </h3>
            <p className="text-cream/80 text-lg max-w-lg leading-relaxed">
              {appSettings.app_section_desc}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              {appSettings.app_store_url ? (
                <a
                  href={appSettings.app_store_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-dark px-8 py-3.5 rounded-full flex items-center gap-3 shadow-xl hover:bg-gold hover:scale-105 transition-all duration-300 text-sm font-bold group"
                >
                  <i className="fab fa-apple text-xl group-hover:-translate-y-1 transition-transform"></i> App Store
                </a>
              ) : (
                <button className="bg-white text-dark px-8 py-3.5 rounded-full flex items-center gap-3 shadow-xl hover:bg-gold hover:scale-105 transition-all duration-300 text-sm font-bold group">
                  <i className="fab fa-apple text-xl group-hover:-translate-y-1 transition-transform"></i> App Store
                </button>
              )}
              {appSettings.play_store_url ? (
                <a
                  href={appSettings.play_store_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent border-2 border-white/30 text-white px-8 py-3.5 rounded-full flex items-center gap-3 hover:border-gold hover:text-gold hover:scale-105 transition-all duration-300 text-sm font-bold group"
                >
                  <i className="fab fa-google-play text-xl group-hover:-translate-y-1 transition-transform"></i> Google Play
                </a>
              ) : (
                <button className="bg-transparent border-2 border-white/30 text-white px-8 py-3.5 rounded-full flex items-center gap-3 hover:border-gold hover:text-gold hover:scale-105 transition-all duration-300 text-sm font-bold group">
                  <i className="fab fa-google-play text-xl group-hover:-translate-y-1 transition-transform"></i> Google Play
                </button>
              )}
            </div>
            <div className="flex items-center gap-3 text-sm text-cream/50 pt-2">
              <i className="fas fa-qrcode text-gold text-xl"></i>
              <span>{appSettings.app_footer_text}</span>
            </div>
          </div>

          <div className="flex-1 flex justify-center w-full relative z-10 lg:justify-end">
            <div className="relative w-full max-w-[320px] transform hover:scale-105 transition-transform duration-700">
              <Image
                src={
                  appSettings.app_mockup_image
                    ? (appSettings.app_mockup_image.startsWith("http") ? appSettings.app_mockup_image : `${process.env.NEXT_PUBLIC_API_URL}${appSettings.app_mockup_image}`)
                    : "https://placehold.co/300x550/f4efe3/c59d5f?text=Mobile+App+Mockup"
                }
                alt="École Couture iOS/Android App mockup"
                width={320}
                height={600}
                className="rounded-[3rem] shadow-2xl border-[10px] border-dark/50 ring-1 ring-gold/30 w-full h-auto object-cover bg-dark"
              />
              <div className="absolute -top-6 -right-6 bg-gold text-dark rounded-full w-16 h-16 flex items-center justify-center shadow-[0_0_30px_rgba(197,157,95,0.4)] animate-bounce">
                <i className="fas fa-download text-2xl"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOGS PREVIEW SECTION */}
      <section className="bg-[#eae2d4] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <span className="text-gold font-semibold uppercase text-sm">Style insights</span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold mt-1">Latest from our blog</h3>
            <p className="text-dark/60 mt-1">Runway trends, technical tutorials & masterclass notes</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.slice(0, 3).map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 bg-[#cfc2ae] flex items-center justify-center relative overflow-hidden">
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
                    <h4 className="font-bold text-lg mt-2 text-dark line-clamp-2 hover:text-gold transition">
                      <Link href={`/blog/${blog.id}`}>{blog.title}</Link>
                    </h4>
                    <p className="text-dark/60 text-sm mt-2 line-clamp-3">{blog.excerpt}</p>
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-dark/5 flex justify-between items-center mt-4">
                  <span className="text-xs text-dark/40">{blog.read_time || "4 min read"}</span>
                  <Link href={`/blog/${blog.id}`} className="text-gold text-sm font-semibold hover:underline">
                    Read article →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS ACCORDION SECTION (Client Component) */}
      <FAQAccordionClient faqs={faqs} />

      <Footer />
    </>
  );
}
