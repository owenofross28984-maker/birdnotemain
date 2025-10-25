import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Showcase from "@/components/Showcase";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] overflow-hidden">
      <div id="hero">
        <Hero />
      </div>
      <Showcase />
      <Features />
      <Footer />
    </main>
  );
}
