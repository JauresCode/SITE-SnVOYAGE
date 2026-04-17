import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { HeroScroll } from "@/components/sections/HeroScroll";
import { FeatureText } from "@/components/sections/FeatureText";
import { PlaneMorph } from "@/components/sections/PlaneMorph";
import { Destinations } from "@/components/sections/Destinations";
import { GlobeFooter } from "@/components/sections/GlobeFooter";
import { BookingModal } from "@/components/ui/BookingModal";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="bg-background text-white min-h-screen">
        <Navbar />
        <HeroScroll />
        <FeatureText />
        <PlaneMorph />
        <Destinations />
        <GlobeFooter />
        <BookingModal />
      </main>
    </SmoothScroll>
  );
}
