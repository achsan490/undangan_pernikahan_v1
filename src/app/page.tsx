"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { motion, AnimatePresence } from "framer-motion";

// Import custom luxury components
import CursorGlow from "@/components/CursorGlow";
import ThreeCanvas from "@/components/ThreeCanvas";
import Preloader from "@/components/Preloader";
import OpeningGate from "@/components/OpeningGate";
import Navbar from "@/components/Navbar";
import MusicPlayer from "@/components/MusicPlayer";

// Import sections
import HeroSection from "@/components/HeroSection";
import CoupleSection from "@/components/CoupleSection";
import StorySection from "@/components/StorySection";
import CountdownSection from "@/components/CountdownSection";
import EventSection from "@/components/EventSection";
import GallerySection from "@/components/GallerySection";
import RSVPSection from "@/components/RSVPSection";
import WishesSection from "@/components/WishesSection";
import GiftSection from "@/components/GiftSection";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [playMusic, setPlayMusic] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      infinite: false,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Freeze scroll until invitation is opened
    lenis.stop();

    return () => {
      lenis.destroy();
    };
  }, []);

  // Control scrolling lock based on gate status
  useEffect(() => {
    if (lenisRef.current) {
      if (isOpen) {
        lenisRef.current.start();
        // Remove overflow-hidden lock if standard browser fallbacks are present
        document.body.style.overflow = "unset";
      } else {
        lenisRef.current.stop();
        document.body.style.overflow = "hidden";
      }
    }
  }, [isOpen]);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setPlayMusic(true);
  };

  return (
    <main className="relative min-h-screen w-full bg-secondary-black overflow-hidden selection:bg-primary-gold/30 selection:text-primary-cream">
      {/* Custom Awwwards Cursor Glow Aura */}
      <CursorGlow />

      {/* WebGL background stardust canvas (always running behind cards) */}
      <ThreeCanvas />

      {/* Multi-stage Luxury Entrance sequence */}
      <Preloader onComplete={() => setLoading(false)} />

      {!loading && (
        <OpeningGate isOpen={isOpen} onOpen={handleOpenInvitation} />
      )}

      {/* Main invitation scroll container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, filter: "blur(15px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full relative"
          >
            {/* Sticky glass Header */}
            <Navbar />

            {/* Cinematic Content Sections */}
            <HeroSection />
            <CoupleSection />
            <StorySection />
            <CountdownSection />
            <EventSection />
            <GallerySection />
            
            {/* RSVP Form & Guestbook */}
            <RSVPSection />
            <WishesSection />
            
            {/* Gift Registry Card Panel */}
            <GiftSection />

            {/* Floating Sound Controller */}
            <MusicPlayer playTriggered={playMusic} />

            {/* Premium Footer Branding */}
            <footer className="relative py-16 bg-black border-t border-primary-gold/10 text-center">
              <span className="font-cormorant text-2xl tracking-widest text-gold-gradient block font-light select-none">
                Adrian & Alyssa
              </span>
              <span className="font-inter text-[8px] tracking-[0.3em] uppercase text-primary-cream/30 mt-2 block">
                Made with love • © 2026 All Rights Reserved
              </span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
