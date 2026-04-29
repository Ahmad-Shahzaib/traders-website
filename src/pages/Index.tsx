import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Markets } from "@/components/landing/Markets";
import { SeamlessTrading } from "@/components/landing/SeamlessTrading";
import { Control } from "@/components/landing/Control";
import { Charts } from "@/components/landing/Charts";
import { MarketAnywhere } from "@/components/landing/MarketAnywhere";
import { Testimonials } from "@/components/landing/Testimonials";
import { Awards } from "@/components/landing/Awards";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <Hero />
        <Markets />
        <SeamlessTrading />
        <Control />
        <Charts />
        <MarketAnywhere />
        <Testimonials />
        <Awards />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
