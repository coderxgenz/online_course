import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Student Reviews & Fashion Shows | NIFD Global",
  description: "See our student reviews, runway shows, and unfiltered moments.",
};

export default async function ReviewsPage() {
  // Fetch data
  const [reviewVideosData, settingsData] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/review-videos`, { next: { revalidate: 60 } }).then((res) => res.json()).catch(() => []),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings`, { next: { revalidate: 60 } }).then((res) => res.json()).catch(() => null),
  ]);

  const reviewVideos = reviewVideosData || [];
  const settings = settingsData || {};

  const logoUrl = settings.logo_image
    ? (settings.logo_image.startsWith("http") ? settings.logo_image : `${process.env.NEXT_PUBLIC_API_URL}${settings.logo_image}`)
    : "/default-logo.png";

  return (
    <div className="font-sans text-dark bg-[#eae2d4] min-h-screen flex flex-col">
      <Header logoUrl={logoUrl} />

      <main className="flex-grow pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          
          {/* Header Section */}
          <div className="text-center mb-16 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark border border-dark/20 text-cream text-xs font-bold uppercase tracking-widest">
              Real Impact
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-dark">
              See it to believe it.
            </h1>
            <p className="text-dark/60 max-w-2xl mx-auto text-lg">
              Experience the journey of our students through their own words and spectacular runway fashion shows.
            </p>
          </div>

          {/* Grid Section */}
          {reviewVideos.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {reviewVideos.map((vid) => {
                const src = vid.video_path?.startsWith("http")
                  ? vid.video_path
                  : `${process.env.NEXT_PUBLIC_API_URL}${vid.video_path}`;

                return (
                  <div key={vid.id} className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden group bg-black/20 shadow-sm hover:shadow-xl transition-shadow">
                    <video
                      src={src}
                      className="w-full h-full object-cover"
                      controls
                      preload="metadata"
                      playsInline
                    />
                    
                    {/* Overlay for type and name */}
                    <div className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/80 to-transparent pointer-events-none z-10 flex flex-col gap-1">
                      <span className={`self-start text-[8px] uppercase font-bold text-white px-2 py-0.5 rounded-full ${vid.type === 'student_review' ? 'bg-blue-500/80' : 'bg-purple-500/80'}`}>
                        {vid.type === 'student_review' ? 'Review' : 'Fashion Show'}
                      </span>
                      {vid.student_name && (
                        <p className="text-white text-xs font-semibold truncate drop-shadow-md">
                          {vid.student_name}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/50 rounded-3xl border border-dark/5">
              <p className="text-dark/50 font-medium">No videos available at the moment.</p>
            </div>
          )}

          <div className="mt-16 text-center">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-sm text-dark hover:text-gold transition">
              <i className="fas fa-arrow-left"></i>
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
