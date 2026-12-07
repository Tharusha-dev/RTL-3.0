import BinaryField from "@/components/BinaryField";
import FooterReveal from "@/components/FooterReveal";
import Loader from "@/components/Loader";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import StructuredData from "@/components/StructuredData";
import Toast from "@/components/Toast";
import { Footer } from "@/components/sections/Connect";
import { ScrollProgress } from "@/components/v2/Blocks";
import Hero from "@/components/v2/Hero";
import { ContactV2, LogoStrip, PartnersV2 } from "@/components/v2/Connect2";
import Marquee from "@/components/v2/Marquee";
import Spotlight from "@/components/v2/motion/Spotlight";
import MotionRoot from "@/components/v2/motion/MotionRoot";
import {
  AboutV2,
  BandSection,
  BinaryV2,
  CommunityV2,
  FaqSection,
  MemoriesSection,
  MissionV2,
  RoadmapSection,
  SessionsSection,
  SpeakersSection,
} from "@/components/v2/Sections";
// @ts-expect-error CSS side-effect imports are handled by Next.js.
import "./home.css";

export default function Home() {
  return (
    <MotionRoot>
      <div className="v2">
        <StructuredData />
        <BinaryField />
        <div className="v2-amb" aria-hidden="true" />
        <Spotlight />
        <Loader />
        <Motion />
        <Toast />
        <ScrollProgress />
        <Nav />
        <div className="page-content">
          <main>
            <Hero />
            <Marquee />
            <LogoStrip />
            <AboutV2 />
            <MissionV2 />
            <BinaryV2 />
            <CommunityV2 />
            <RoadmapSection />
            <MemoriesSection />
            <SpeakersSection />
            <SessionsSection />
            <BandSection />
            <FaqSection />
            <PartnersV2 />
            <ContactV2 />
          </main>
          <Footer />
        </div>
        <FooterReveal />
      </div>
    </MotionRoot>
  );
}
