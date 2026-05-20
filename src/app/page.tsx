import { Navbar } from "@/components/sections/Navbar";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { ProductsMarquee } from "@/components/sections/ProductsMarquee";
import { Features } from "@/components/sections/Features";
import { Stats } from "@/components/sections/Stats";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0a06]">
      <Navbar />
      <CinematicHero />
      <Stats />
      <ProductsMarquee />
      <Features />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
