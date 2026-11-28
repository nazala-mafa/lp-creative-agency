import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Works from "@/components/Works";
import CaseStudy from "@/components/CaseStudy";
import Services from "@/components/Services";
import Numbers from "@/components/Numbers";
import Studio from "@/components/Studio";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Works />
        <CaseStudy />
        <Services />
        <Numbers />
        <Studio />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
