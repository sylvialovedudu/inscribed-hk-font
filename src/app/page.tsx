import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { HistorySection } from "@/components/HistorySection";
import { FeatureAnalysisSection } from "@/components/FeatureAnalysisSection";
import { CalligrapherDeck } from "@/components/CalligrapherDeck";
import { DemolitionStatement } from "@/components/DemolitionStatement";
import { RemovalStatsSection } from "@/components/RemovalStatsSection";
import { PreservationSection } from "@/components/PreservationSection";
import { ClosingSection } from "@/components/ClosingSection";
import { ReferencesFooter } from "@/components/ReferencesFooter";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main className="bg-black text-ink-body">
        <HeroSection />
        <IntroSection />
        <HistorySection />
        <FeatureAnalysisSection />
        <CalligrapherDeck />
        <DemolitionStatement />
        <RemovalStatsSection />
        <PreservationSection />
        <ClosingSection />
      </main>
      <ReferencesFooter />
    </>
  );
}
