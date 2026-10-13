import "./App.css";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/sections/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Excellence } from "@/sections/Excellence";
import { Gallery } from "@/sections/Gallery";
import { Products } from "@/sections/Products";
import { ParallaxBanner } from "@/sections/ParallaxBanner";
import { Leadership } from "@/sections/Leadership";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Excellence />
        <Gallery />
        <Products />
        <ParallaxBanner />
        <Leadership />
        <Contact />
      </main>
      <Footer />
      <Toaster richColors position="top-center" />
    </>
  );
}
