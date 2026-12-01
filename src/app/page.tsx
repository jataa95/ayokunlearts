import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Statement } from "@/components/Statement";
import { Gallery } from "@/components/Gallery";
import { Catalogue } from "@/components/Catalogue";
import { Process } from "@/components/Process";
import { UpClose } from "@/components/UpClose";
import { About } from "@/components/About";
import { Commissions } from "@/components/Commissions";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Lightbox } from "@/components/Lightbox";
import { Cursor } from "@/components/Cursor";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="top">
        <Hero />
        <Statement />
        <Gallery />
        <Catalogue />
        <Process />
        <UpClose />
        <About />
        <Commissions />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Lightbox />
      <Reveal />
      <Cursor />
    </>
  );
}
