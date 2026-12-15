"use client";

import { useState } from "react";
import { PhoneCall, MessageSquareText } from "lucide-react";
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
      <AiHeatpumpChat />

      {/* Mobile Bottom Sticky Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-30 flex gap-2 border-t border-border bg-white/95 p-2.5 backdrop-blur-md md:hidden">
        <a
          href={SITE_CONFIG.contact.phoneHref}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-primary/25 bg-white py-3 text-xs font-extrabold text-primary"
        >
          <PhoneCall className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>전화 상담</span>
        </a>
        <a
          href="#consult-form"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-accent py-3 text-xs font-extrabold text-white shadow-sm"
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          <span>무료 상담 접수</span>
        </a>
      </div>
    </div>
  );
}
