import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/hero/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816]">
      <Navbar />
      <HeroSection />
    </main>
  );
}
