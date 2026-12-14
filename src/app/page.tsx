import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SpiritSection } from "@/components/sections/SpiritSection";
import { DivisionsSection } from "@/components/sections/DivisionsSection";
import { ActivitiesMomentsSection } from "@/components/sections/ActivitiesMomentsSection";
import { JoinSection } from "@/components/sections/JoinSection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <HeroSection />
      {/* 2. ABOUT HIMA-TI */}
      <AboutSection />
      {/* 3. OUR SPIRIT */}
      <SpiritSection />
      {/* 4. OUR DIVISIONS */}
      <DivisionsSection />
      {/* 5. ACTIVITIES & MOMENTS */}
      <ActivitiesMomentsSection />
      {/* 6. JOIN THE MOVEMENT */}
      <JoinSection />
      {/* 7. FOOTER (rendered in RootLayout) */}
    </>
  );
}
