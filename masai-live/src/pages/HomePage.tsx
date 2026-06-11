import { useState } from "react";
import { sessions } from "../data/sessions";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import HeroSection from "../sections/HeroSection";
import SessionsGrid from "../sections/SessionsGrid";
import AuthBanner from "../components/ui/AuthBanner";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <>
      <Navbar />
      <main className="pt-16 relative">
        {/* ── Global dot grid background ── */}
        <div className="fixed inset-0 dot-grid opacity-20 pointer-events-none z-0" />

        {/* ── HeroSection with its own background ── */}
        <div className="relative z-10">
          <HeroSection />
        </div>

        {/* ── Gradient separator line ── */}
        <div className="gradient-line max-w-5xl mx-auto" />

        {/* ── Sessions ── */}
        <div className="relative z-10">
          <SessionsGrid
            sessions={sessions}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>

        {/* ── Another gradient separator ── */}
        <div className="gradient-line max-w-5xl mx-auto" />

        {/* ── Auth Banner ── */}
        <div className="relative z-10 py-20 px-6">
          {/* Subtle side glows behind auth area */}
          <div className="hero-glow animate-pulse-glow w-[500px] h-[300px] bg-brand-orange/8 -top-20 left-1/2 -translate-x-1/2" />
          <AuthBanner />
        </div>
      </main>
      <Footer />
    </>
  );
}