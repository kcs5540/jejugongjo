"use client";

import { useState } from "react";
import { type SectorKey } from "@/config/siteConfig";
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
      <AiHeatpumpChat />
    </div>
  );
}
