import Navbar from "@/components/navigation/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import ImpactNumbers from "@/components/sections/ImpactNumbers";
import EcosystemMap from "@/components/sections/EcosystemMap";
import WhyJoin from "@/components/sections/WhyJoin";
import Events from "@/components/sections/Events";
import MemberStories from "@/components/sections/MemberStories";
import PolicyInfluence from "@/components/sections/PolicyInfluence";
import BusinessIntelligence from "@/components/sections/BusinessIntelligence";
import MembershipTiers from "@/components/sections/MembershipTiers";
import BusinessComment from "@/components/sections/BusinessComment";
import LeadershipNetwork from "@/components/sections/LeadershipNetwork";
import Partners from "@/components/sections/Partners";
import AIAssistant from "@/components/sections/AIAssistant";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main style={{ background: "#030712" }}>
      <Navbar />
      <HeroSection />
      <ImpactNumbers />
      <EcosystemMap />
      <WhyJoin />
      <Events />
      <MemberStories />
      <PolicyInfluence />
      <BusinessIntelligence />
      <MembershipTiers />
      <BusinessComment />
      <LeadershipNetwork />
      <Partners />
      <AIAssistant />
      <Contact />
      <Footer />
    </main>
  );
}
