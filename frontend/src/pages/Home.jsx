import Hero from "../components/home/Hero.jsx";
import WhyJoy from "../components/home/WhyJoy.jsx";
import StatsCounter from "../components/home/StatsCounter.jsx";
import ProgramsGrid from "../components/home/ProgramsGrid.jsx";
import ComingSoon from "../components/home/ComingSoon.jsx";
import DiscoverSection from "../components/home/DiscoverSection.jsx";
import AdmissionSection from "../components/admission/AdmissionSection.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <WhyJoy />
      <StatsCounter />
      <ProgramsGrid />
      <ComingSoon />
      <DiscoverSection />
      <AdmissionSection />
    </>
  );
}
