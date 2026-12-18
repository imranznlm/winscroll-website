import Audience from "@/components/Audience";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import GlideShowcase from "@/components/GlideShowcase";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Install from "@/components/Install";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import ScrollLab from "@/components/ScrollLab";
import SmoothScroll from "@/components/SmoothScroll";
import TrustStrip from "@/components/TrustStrip";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <div className="frame frame-top">
          <HowItWorks />
          <ScrollLab />
          <GlideShowcase />
        </div>
        <Audience />
        <div className="frame">
          <Pricing />
          <FAQ />
        </div>
        <Install />
      </main>
      <Footer />
    </>
  );
}
