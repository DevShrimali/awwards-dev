'use client';

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Process from "@/components/Process";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";

import ExperienceLoader from "@/components/ExperienceLoader";
import AudioManager from "@/components/AudioManager";
import GeometricBackground from "@/components/GeometricBackground";
import CenterCircle from "@/components/CenterCircle";
import { useState } from "react";

export default function Home() {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      {/* 1. Initial Loader Overlay */}
      {!hasLoaded && (
        <ExperienceLoader onComplete={(muted) => {
          setIsMuted(muted);
          setHasLoaded(true);
        }} />
      )}

      {/* 2. Global Audio Context (Runs once loaded) */}
      <AudioManager isLoaded={hasLoaded} isMuted={isMuted} />

      {/* Mute Toggle */}
      {hasLoaded && (
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="fixed bottom-6 left-6 z-[9999] text-[#f5f5f5]/50 hover:text-[#f5f5f5] transition-colors p-3 rounded-full hover:bg-white/5 backdrop-blur-sm mix-blend-difference border border-transparent hover:border-white/10"
          aria-label={isMuted ? "Unmute sound" : "Mute sound"}
        >
          {isMuted ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
          )}
        </button>
      )}

      {/* 3. Fixed Background Elements */}
      <GeometricBackground isLoaded={hasLoaded} />
      <CenterCircle isLoaded={hasLoaded} />

      {/* 4. Main Content (Revealed after load) */}
      <div
        className="relative z-[100] transition-opacity duration-1000"
        style={{ opacity: hasLoaded ? 1 : 0, pointerEvents: hasLoaded ? 'auto' : 'none' }}
      >
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Process />
        <Work />
        <Experience />
        <Certifications />
        <Footer />
      </div>
    </main>
  );
}
