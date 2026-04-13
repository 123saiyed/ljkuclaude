import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Programs from "@/components/sections/Programs";
import About from "@/components/sections/About";
import Initiatives from "@/components/sections/Initiatives";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Programs />
        <About />
        <Initiatives />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
