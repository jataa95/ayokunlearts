import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Mediums } from "@/components/Mediums";
import { Works } from "@/components/Works";
import { Process } from "@/components/Process";
import { Reel } from "@/components/Reel";
import { About } from "@/components/About";
import { Commissions } from "@/components/Commissions";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Mediums />
        <Works />
        <Process />
        <Reel />
        <About />
        <Commissions />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
