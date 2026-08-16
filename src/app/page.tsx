import About from "@/components/About";
import Cases from "@/components/Cases";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Services from "@/components/Services";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Testimonials from "@/components/Testimonials";
import TrustBar from "@/components/TrustBar";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <TrustBar />
        <Services />
        <Process />
        <Cases />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
