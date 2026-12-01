import BinaryField from "@/components/BinaryField";
import FooterReveal from "@/components/FooterReveal";
import Loader from "@/components/Loader";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import StructuredData from "@/components/StructuredData";
import Toast from "@/components/Toast";
import { About, Community, Mission } from "@/components/sections/About";
import { Contact, Faq, Footer, Partners } from "@/components/sections/Connect";
import { Hero, LogoRow } from "@/components/sections/Hero";
import { Memories, Roadmap, Sessions } from "@/components/sections/Programme";

export default function Home() {
  return (
    <>
      <StructuredData />
      <BinaryField />
      <Loader />
      <Motion />
      <Toast />
      <Nav />
      <div className="page-content">
        <main>
          <Hero />
          <LogoRow />
          <About />
          <Mission />
          <Community />
          <Roadmap />
          <Memories />
          <Sessions />
          <Faq />
          <Partners />
          <Contact />
        </main>
        <Footer />
      </div>
      <FooterReveal />
    </>
  );
}
