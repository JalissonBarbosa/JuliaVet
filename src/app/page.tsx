import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Consultation } from "@/components/sections/Consultation";
import { Services } from "@/components/sections/Services";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Consultation />
        <About />
        <Services />
        <WhyChoose />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
