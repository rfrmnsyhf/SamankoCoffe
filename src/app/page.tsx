import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Philosophy from "@/components/sections/Philosophy";
import MenuSection from "@/components/sections/Menu";
import Experience from "@/components/sections/Experience";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import InstagramFeed from "@/components/sections/InstagramFeed";
import LocationSection from "@/components/sections/Location";
import Footer from "@/components/Footer";
import { SectionDivider } from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Story />
        <SectionDivider />
        <Philosophy />
        <MenuSection />
        <Experience />
        <Gallery />
        <Testimonials />
        <InstagramFeed />
        <LocationSection />
      </main>
      <Footer />
    </>
  );
}
