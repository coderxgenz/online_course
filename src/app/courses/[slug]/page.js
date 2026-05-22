import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseFaqAccordion from "@/components/CourseFaqAccordion";

// Dynamic SEO Metadata for Course Page
export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/courses/${slug}`);
    if (!res.ok) return { title: "Course Not Found" };
    
    const course = await res.json();
    const ogImage = course.cover_image
      ? (course.cover_image.startsWith("http") ? course.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${course.cover_image}`)
      : 'https://placehold.co/1200x630/f4efe3/c59d5f?text=Ecole+Couture+Course';

    return {
      title: `${course.title} | École Couture Courses`,
      description: course.description,
      openGraph: {
        title: `${course.title} - Online Course`,
        description: course.description,
        images: [{ url: ogImage }],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: course.title,
        description: course.description,
        images: [ogImage],
      }
    };
  } catch (error) {
    return { title: "École Couture Courses" };
  }
}

// Fetch Course Data on the Server
async function getCourseData(slug) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/courses/${slug}`, {
    next: { revalidate: 60 } // Revalidate every 60 seconds
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function CourseDetails({ params }) {
  const { slug } = await params;
  const course = await getCourseData(slug);

  if (!course) {
    return (
      <>
        <Header />
        <div className="max-w-xl mx-auto px-6 py-24 text-center space-y-4">
          <i className="fas fa-exclamation-triangle text-5xl text-gold"></i>
          <h2 className="font-serif text-2xl font-bold">Course Not Found</h2>
          <p className="text-dark/60">The signature course you are looking for may have been archived or updated.</p>
          <Link href="/#courses" className="inline-block bg-dark text-cream rounded-full px-6 py-2 text-sm font-semibold">
            Return to Courses
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  // Parse syllabus JSON
  let syllabusItems = [];
  try {
    syllabusItems = JSON.parse(course.syllabus) || [];
  } catch (e) {
    if (typeof course.syllabus === "string") {
      syllabusItems = course.syllabus.split(",").map(i => i.trim());
    } else {
      syllabusItems = course.syllabus || [];
    }
  }

  // JSON-LD Schema Markup for Course
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": course.title,
    "description": course.description,
    "provider": {
      "@type": "Organization",
      "name": "École Couture",
      "sameAs": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    },
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "online",
      "courseWorkload": course.duration || "Self-paced",
    },
    "offers": {
      "@type": "Offer",
      "price": course.price,
      "priceCurrency": "INR",
      "category": course.category
    }
  };

  // Parse FAQs
  let faqItems = [];
  try {
    faqItems = JSON.parse(course.faqs) || [];
  } catch (e) {
    faqItems = [];
  }

  return (
    <>
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <Link href="/#courses" className="text-gold font-semibold text-sm hover:underline flex items-center gap-1 mb-6">
          ← Back to all courses
        </Link>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Main Course Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <span className="bg-gold/20 text-gold font-bold text-xs uppercase px-3 py-1 rounded-full border border-gold/30">
                {course.category}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-dark">{course.title}</h1>
              <p className="text-dark/80 text-lg leading-relaxed">{course.description}</p>
            </div>

            <div className="bg-white/60 p-6 rounded-2xl border border-white flex flex-wrap gap-8">
              <div>
                <p className="text-xs text-dark/40 uppercase font-bold tracking-wider">Duration</p>
                <p className="font-bold text-dark text-lg flex items-center gap-2 mt-1">
                  <i className="far fa-clock text-gold"></i> {course.duration || "Self-paced"}
                </p>
              </div>
              <div>
                <p className="text-xs text-dark/40 uppercase font-bold tracking-wider">Format</p>
                <p className="font-bold text-dark text-lg flex items-center gap-2 mt-1">
                  <i className="fas fa-video text-gold"></i> Live atelier critique + video
                </p>
              </div>
              <div>
                <p className="text-xs text-dark/40 uppercase font-bold tracking-wider">Resource Kit</p>
                <p className="font-bold text-dark text-lg flex items-center gap-2 mt-1">
                  <i className="fas fa-box-open text-gold"></i> Free designer toolkit
                </p>
              </div>
            </div>

            {/* Course Syllabus */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-dark">Course Curriculum</h3>
              <div className="space-y-3">
                {syllabusItems.map((item, index) => (
                  <div key={index} className="bg-white p-5 rounded-xl border border-dark/5 flex gap-4 items-center hover:shadow-sm transition">
                    <span className="w-8 h-8 rounded-full bg-gold text-dark flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </span>
                    <span className="font-medium text-dark">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Course FAQs */}
            <CourseFaqAccordion faqs={faqItems} />
          </div>

          {/* Checkout sidebar */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-dark/5 space-y-6 sticky top-28">
            <div className="h-44 bg-[#ddcfbc] rounded-2xl flex items-center justify-center text-cream overflow-hidden relative">
              {course.cover_image ? (
                <Image
                  src={course.cover_image.startsWith("http") ? course.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${course.cover_image}`}
                  alt={course.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              ) : (
                <i className={`${course.icon || "fas fa-vector-square"} text-6xl text-gold`}></i>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gold">₹{course.price}</span>
                {course.original_price && (
                  <span className="line-through text-dark/40 text-lg">₹{course.original_price}</span>
                )}
                {course.discount_percent && (
                  <span className="bg-gold/20 text-gold text-xs font-bold px-2 py-1 rounded-full ml-2">
                    {course.discount_percent} OFF
                  </span>
                )}
              </div>
              <p className="text-xs text-dark/50">One-time payment. Lifetime dashboard access.</p>
            </div>

            {course.buy_link ? (
              <a
                href={course.buy_link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-block text-center bg-dark text-cream rounded-full py-3.5 font-bold shadow-lg hover:bg-dark/90 transition text-sm transform hover:-translate-y-0.5"
              >
                Enroll & Secure Seat
              </a>
            ) : (
              <button
                className="w-full bg-dark text-cream rounded-full py-3.5 font-bold shadow-lg opacity-80 cursor-not-allowed transition text-sm"
                disabled
              >
                Seat Not Available
              </button>
            )}

            <div className="border-t border-dark/5 pt-4 space-y-2.5">
              <p className="text-xs text-dark/60 flex items-center gap-2">
                <i className="fas fa-shield-alt text-gold"></i> Secure checkout with Stripe & PayPal
              </p>
              <p className="text-xs text-dark/60 flex items-center gap-2">
                <i className="fas fa-undo text-gold"></i> 14-day money-back refund guarantee
              </p>
              <p className="text-xs text-dark/60 flex items-center gap-2">
                <i className="fas fa-certificate text-gold"></i> Accredited designer diploma included
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
