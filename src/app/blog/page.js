import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogClient from "./BlogClient";

export const metadata = {
  title: "Fashion Design Blog & Editorial | École Couture",
  description: "Expert insights on fashion forecasting, digital pattern making tutorials, couture history, and student runway stories. Read the latest from our editorial magazine.",
  keywords: ["fashion blog", "fashion design tips", "couture history", "pattern making tutorial", "fashion forecasting"],
  openGraph: {
    title: "Fashion Design Blog & Editorial | École Couture",
    description: "Expert insights on fashion forecasting, pattern making tutorials, and student runway stories.",
    images: [{ url: "https://placehold.co/1200x630/f4efe3/c59d5f?text=Ecole+Couture+Editorial" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fashion Design Blog & Editorial | École Couture",
    description: "Expert insights on fashion forecasting, pattern making tutorials, and student runway stories.",
    images: ["https://placehold.co/1200x630/f4efe3/c59d5f?text=Ecole+Couture+Editorial"],
  },
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <BlogClient />
      <Footer />
    </>
  );
}
