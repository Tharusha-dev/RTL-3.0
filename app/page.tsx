import { Sprites } from "@/components/Brand";
import CityCanvas from "@/components/CityCanvas";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import ScrollFx from "@/components/ScrollFx";
import Toast from "@/components/Toast";
import { About, Community, Mission } from "@/components/sections/About";
import { Contact, Faq, Footer, Partners } from "@/components/sections/Connect";
import { Hero, Strip, Tapes } from "@/components/sections/Hero";
import { Memories, Roadmap, Sessions } from "@/components/sections/Programme";

export default function Home() {
  return (
    <>
      <Sprites />
      <Loader />
      <CityCanvas />
      <ScrollFx />
      <Toast />
      <Nav />
      <main>
        <Hero />
        <Strip />
        <Tapes />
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
