import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutClient from "./AboutClient";

export const metadata = {
  title: "About Us | École Couture Fashion Institute",
  description: "Learn about École Couture — a premium online fashion education platform founded by industry professionals from Dior, Burberry & Alexander McQueen. Democratizing high-end fashion design training worldwide.",
  openGraph: {
    title: "About École Couture | Our Legacy & Mission",
    description: "Founded by designers from Dior, Burberry & McQueen, École Couture brings elite fashion training to aspiring designers worldwide.",
    images: [{ url: "https://placehold.co/1200x630/f4efe3/c59d5f?text=About+Ecole+Couture" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About École Couture | Our Legacy & Mission",
    description: "Founded by designers from Dior, Burberry & McQueen, bringing elite fashion training worldwide.",
    images: ["https://placehold.co/1200x630/f4efe3/c59d5f?text=About+Ecole+Couture"],
  },
};

export default function About() {
  return (
    <>
      <Header />
      <AboutClient />
      <Footer />
    </>
  );
}
