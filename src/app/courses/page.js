import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CoursesClient from "./CoursesClient";

export const metadata = {
  title: "Online Fashion Design Courses | École Couture",
  description: "Browse our signature fashion design curriculum — draping, digital sketching, pattern making, and couture business. Self-paced, career-ready, with lifetime access. Enroll today.",
  keywords: ["fashion design courses", "online draping course", "digital sketching", "pattern making", "couture certification"],
  openGraph: {
    title: "Online Fashion Design Courses | École Couture",
    description: "Browse our signature fashion design curriculum. Self-paced, career-ready, with lifetime access.",
    images: [{ url: "https://placehold.co/1200x630/f4efe3/c59d5f?text=Fashion+Courses" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Fashion Design Courses | École Couture",
    description: "Browse our signature fashion design curriculum. Self-paced, career-ready, with lifetime access.",
    images: ["https://placehold.co/1200x630/f4efe3/c59d5f?text=Fashion+Courses"],
  },
};

export default function CoursesPage() {
  return (
    <>
      <Header />
      <CoursesClient />
      <Footer />
    </>
  );
}
