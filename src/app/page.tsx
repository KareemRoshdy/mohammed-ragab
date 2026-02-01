import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import OurPartenars from "@/components/OurPartenars";
import { ContactUs } from "@/components/ContactUs";

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <Features />
      <OurPartenars />
      <ContactUs />
      <Footer />
    </main>
  );
}
