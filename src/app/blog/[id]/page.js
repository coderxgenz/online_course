import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Generate SEO Metadata for this specific blog post
export async function generateMetadata({ params }) {
  const { id } = await params;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs/${id}`);
    if (!res.ok) return { title: "Blog Not Found" };
    
    const blog = await res.json();
    const ogImage = blog.cover_image
      ? (blog.cover_image.startsWith("http") ? blog.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${blog.cover_image}`)
      : 'https://placehold.co/1200x630/f4efe3/c59d5f?text=Ecole+Couture';

    return {
      title: `${blog.title} | École Couture Editorial`,
      description: blog.excerpt,
      openGraph: {
        title: blog.title,
        description: blog.excerpt,
        images: [{ url: ogImage }],
        type: "article",
        publishedTime: blog.published_at,
        authors: ["École Couture"],
      },
      twitter: {
        card: "summary_large_image",
        title: blog.title,
        description: blog.excerpt,
        images: [ogImage],
      }
    };
  } catch (error) {
    return { title: "École Couture Editorial" };
  }
}

// Server Component Fetch Data
async function getBlogData(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs/${id}`, {
    next: { revalidate: 60 } // Revalidate every 60 seconds
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function BlogShow({ params }) {
  const { id } = await params;
  const blog = await getBlogData(id);

  if (!blog) {
    return (
      <>
        <Header />
        <div className="max-w-xl mx-auto px-6 py-24 text-center space-y-4">
          <i className="fas fa-exclamation-triangle text-5xl text-gold"></i>
          <h2 className="font-serif text-2xl font-bold">Article Not Found</h2>
          <p className="text-dark/60">The editorial article you are looking for may have been archived or removed.</p>
          <Link href="/blog" className="inline-block bg-dark text-cream rounded-full px-6 py-2 text-sm font-semibold">
            Return to Editorial
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  // JSON-LD Schema Markup
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "image": blog.cover_image ? (blog.cover_image.startsWith("http") ? blog.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${blog.cover_image}`) : "",
    "datePublished": blog.published_at,
    "author": [{
        "@type": "Organization",
        "name": "École Couture",
        "url": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
      }]
  };

  return (
    <>
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <article className="max-w-3xl mx-auto px-6 py-12 md:py-20">
        <Link href="/blog" className="text-gold font-semibold text-sm hover:underline flex items-center gap-1 mb-6">
          ← Back to all articles
        </Link>

        <div className="space-y-4 mb-8">
          <span className="bg-gold/20 text-gold font-bold text-xs uppercase px-3 py-1 rounded-full border border-gold/30">
            {blog.category}
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-dark leading-tight">{blog.title}</h1>
          <div className="flex gap-4 items-center text-xs text-dark/50 pt-2">
            <span>Published on {new Date(blog.published_at).toLocaleDateString()}</span>
            <span>·</span>
            <span>{blog.read_time || "5 min read"}</span>
          </div>
        </div>

        <div className="bg-[#cfc2ae] h-96 rounded-[2.5rem] overflow-hidden mb-12 shadow-xl flex items-center justify-center">
          {blog.cover_image ? (
            <Image
              src={blog.cover_image.startsWith("http") ? blog.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${blog.cover_image}`}
              alt={blog.title}
              width={1000}
              height={500}
              className="w-full h-full object-cover mix-blend-multiply"
            />
          ) : (
            <Image
              src="https://placehold.co/1000x500/f4efe3/c59d5f?text=École+Couture+Editorial"
              alt={blog.title}
              width={1000}
              height={500}
              className="w-full h-full object-cover mix-blend-multiply"
            />
          )}
        </div>

        <div className="space-y-6 text-dark/80 text-lg leading-relaxed font-sans">
          <p className="font-semibold text-dark text-xl leading-relaxed italic border-l-4 border-gold pl-6 py-1">
            {blog.excerpt}
          </p>
          <div className="pt-4 whitespace-pre-line">{blog.content}</div>
        </div>
      </article>

      <Footer />
    </>
  );
}
