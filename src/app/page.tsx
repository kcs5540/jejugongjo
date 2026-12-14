"use client";

import { useState } from "react";
import { PhoneCall } from "lucide-react";
import { SITE_CONFIG, type SectorKey } from "@/config/siteConfig";
import { Header } from "@/components/Header";
import { HeroShortsSection } from "@/components/HeroShortsSection";
import { SectorTabsSection } from "@/components/SectorTabsSection";
import { WhyJejuGongjoSection } from "@/components/WhyJejuGongjoSection";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { FaqSection } from "@/components/FaqSection";
import { ConsultFormSection } from "@/components/ConsultFormSection";
import { Footer } from "@/components/Footer";
import { AiHeatpumpChat } from "@/components/AiHeatpumpChat";

export default function HomePage() {
  const [selectedSector, setSelectedSector] = useState<SectorKey>("residential");
  const [prefilledNote, setPrefilledNote] = useState("");

  const scrollToForm = (sector: SectorKey, note?: string) => {
    setSelectedSector(sector);
    if (note) {
      setPrefilledNote(note);
    }
    const el = document.getElementById("consult-form");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <HeroShortsSection
          onSelectSectorAndScroll={(sector) => scrollToForm(sector)}
        />
        <SectorTabsSection
          selectedSector={selectedSector}
          onSelectSector={setSelectedSector}
          onRequestConsult={(sector) => scrollToForm(sector)}
        />
        <WhyJejuGongjoSection />
        <SavingsCalculator
          selectedSector={selectedSector}
          onSelectSector={setSelectedSector}
          onApplyCalculator={(sector, summary) => scrollToForm(sector, summary)}
        />
        <FaqSection />
        <ConsultFormSection
          selectedSector={selectedSector}
          onSelectSector={setSelectedSector}
          prefilledNote={prefilledNote}
        />
      </main>
      <Footer />
      <a
        href={SITE_CONFIG.contact.phoneHref}
        aria-label={`${SITE_CONFIG.company.name} 본사 상담 전화 ${SITE_CONFIG.contact.phoneDisplay}`}
        className="btn-premium fixed right-3 bottom-[4.5rem] z-40 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-2.5 text-xs font-extrabold whitespace-nowrap text-white shadow-xl shadow-accent/30 hover:opacity-95 sm:hidden"
      >
        <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>전화 {SITE_CONFIG.contact.phoneDisplay}</span>
      </a>
      <AiHeatpumpChat />
    </div>
  );
}
