"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function AboutClient() {
  const [aboutText, setAboutText] = useState(
    "École Couture is a premium online fashion education platform. Our mission is to democratize high-end fashion design training, bringing elite industry expertise to aspiring designers worldwide, regardless of geographical location."
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.about_us_content) {
          setAboutText(data.about_us_content);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading about setting:", err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="max-w-4xl mx-auto px-6 py-16 md:py-24">
      <span className="text-gold font-semibold uppercase text-xs tracking-widest block text-center">our legacy</span>
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-center mt-2 mb-8 text-dark">
        About École Couture
      </h1>

      <div className="bg-[#e2d8cb] h-96 rounded-[2.5rem] overflow-hidden mb-12 shadow-xl">
        <Image
          src="https://placehold.co/1000x500/f4efe3/c59d5f?text=Fashion+Atelier+École+Couture"
          alt="École Couture Atelier"
          width={1000}
          height={500}
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="space-y-6 text-dark/80 text-lg leading-relaxed">
        <p className="font-medium text-dark text-xl italic border-l-4 border-gold pl-6">
          &quot;We believe fashion design isn&apos;t just about sketching clothes; it&apos;s about translating creative philosophy into tangible three-dimensional masterpieces.&quot;
        </p>
        <p className="pt-4">{aboutText}</p>
        <p>
          Founded by a collective of industry professionals with active experience at top fashion houses including Dior, Burberry, and Alexander McQueen, École Couture has become the premier global digital space for fashion learning. Our intensive courses fuse classic tailoring methodologies with modern technology—such as 3D digital pattern drafting, Procreate fashion forecasting, and sustainable supply chain dynamics.
        </p>
        <p>
          Whether you are starting from empty sketchbooks or look to polish technical skills to launch an independent label, our guided syllabi, live atelier critics, and global alumni network will fuel your creative expansion.
        </p>
      </div>

      {/* TEAM MEMBERS */}
      <section className="mt-20">
        <h3 className="font-serif text-3xl font-bold text-center mb-10 text-dark">Meet Our Academic Directors</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Elena Rostova", role: "Creative Director & Ex-Dior designer", initial: "ER" },
            { name: "Marcus Thorne", role: "Pattern Master & CLO 3D specialist", initial: "MT" },
            { name: "Sarah Jenkins", role: "Fashion Branding & Retail Strategist", initial: "SJ" }
          ].map((director, i) => (
            <div key={i} className="bg-white/60 p-6 rounded-2xl border border-white text-center shadow-sm">
              <div className="w-16 h-16 rounded-full bg-gold/20 text-gold flex items-center justify-center font-bold text-lg mx-auto mb-4">
                {director.initial}
              </div>
              <h4 className="font-bold text-lg text-dark">{director.name}</h4>
              <p className="text-xs text-dark/50 mt-1">{director.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
