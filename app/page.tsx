"use client";

import { useState } from "react";
import { Lang } from "@/lib/translations";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SaveTheDate from "@/components/SaveTheDate";
import Story from "@/components/Story";
import Info from "@/components/Info";
import RSVPModal from "@/components/RSVPModal";
import Gallery from "@/components/Gallery";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  const [lang, setLang] = useState<Lang>("fr");
  const [isRSVPModalOpen, setIsRSVPModalOpen] = useState(false);

  const openRSVP = () => setIsRSVPModalOpen(true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[color:var(--brand-white)] via-[color:var(--brand-gold-soft)]/15 to-[color:var(--brand-white)] text-[color:var(--brand-ink)]">
      <Header lang={lang} setLang={setLang} onOpenRSVP={openRSVP} />

      <main>
        <Hero lang={lang} onOpenRSVP={openRSVP} />
        <SaveTheDate lang={lang} onOpenRSVP={openRSVP} />
        <Story lang={lang} />
        <Info lang={lang} />
        <Gallery lang={lang} />
        <Partners lang={lang} />
      </main>

      <RSVPModal lang={lang} isOpen={isRSVPModalOpen} onClose={() => setIsRSVPModalOpen(false)} />

      <Footer lang={lang} />
      <ScrollToTop />
    </div>
  );
}
