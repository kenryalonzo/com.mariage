"use client";

import { useState } from "react";
import { Lang } from "@/lib/translations";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SaveTheDate from "@/components/SaveTheDate";
import Story from "@/components/Story";
import Info from "@/components/Info";
import RSVP from "@/components/RSVP";
import Gallery from "@/components/Gallery";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  const [lang, setLang] = useState<Lang>("fr");

  return (
    <div className="min-h-screen bg-[color:var(--brand-white)] text-[color:var(--brand-ink)]">
      <Header lang={lang} setLang={setLang} />

      <main className="pt-16">
        <Hero lang={lang} />
        <SaveTheDate lang={lang} />
        <Story lang={lang} />
        <Info lang={lang} />
        <RSVP lang={lang} />
        <Gallery lang={lang} />
        <Partners lang={lang} />
      </main>

      <Footer lang={lang} />
      <ScrollToTop />
    </div>
  );
}
