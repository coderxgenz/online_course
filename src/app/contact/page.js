import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Us | École Couture Fashion Institute",
  description: "Get in touch with École Couture. Have questions about our fashion design courses, scholarships, or group enrollment? Contact our studio team and we'll reply within 24 hours.",
  openGraph: {
    title: "Contact École Couture | Get In Touch",
    description: "Questions about fashion design courses or scholarships? Contact our studio team — we reply within 24 hours.",
    images: [{ url: "https://placehold.co/1200x630/f4efe3/c59d5f?text=Contact+Ecole+Couture" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact École Couture",
    description: "Questions about fashion design courses or scholarships? Contact our studio team — we reply within 24 hours.",
    images: ["https://placehold.co/1200x630/f4efe3/c59d5f?text=Contact+Ecole+Couture"],
  },
};

export default function Contact() {
  return (
    <>
      <Header />
      <ContactClient />
      <Footer />
    </>
  );
}
