import { Sprites } from "@/components/Brand";
import Loader from "@/components/Loader";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Toast from "@/components/Toast";
import { About, Community, Mission } from "@/components/sections/About";
import { Contact, Faq, Footer, Partners } from "@/components/sections/Connect";
import { Hero, LogoRow } from "@/components/sections/Hero";
import { Memories, Roadmap, Sessions } from "@/components/sections/Programme";

export default function Home() {
  return (
    <>
      <Sprites />
      <Loader />
      <Motion />
      <Toast />
      <Nav />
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
    </>
  );
}
