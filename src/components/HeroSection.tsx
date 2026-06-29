"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroSection() {
  const { scrollY } = useScroll();

  // Scroll parallax mapping for Awwwards-style layering
  const textY = useTransform(scrollY, [0, 600], [0, 200]);
  const bgY = useTransform(scrollY, [0, 1000], [0, 300]);
  const textOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section 
      id="home" 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-secondary-black"
    >
      {/* Background Image / Video Simulation */}
      <motion.div 
        className="absolute inset-0 w-full h-full"
        style={{ y: bgY }}
      >
        <img
          src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1920"
          alt="Luxury wedding backdrop"
          className="w-full h-full object-cover scale-105"
        />
        {/* Soft, rich cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-secondary-black via-secondary-black/40 to-transparent" />
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      {/* Hero Typography Contents */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 text-center max-w-4xl px-4 flex flex-col items-center justify-center"
      >
        {/* Animated Sub-quote */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="font-inter text-[10px] md:text-xs tracking-[0.4em] uppercase text-primary-gold"
        >
          Save the Date • 10.10.2026
        </motion.p>

        {/* Large Elegant Names */}
        <div className="my-8 space-y-2 md:space-y-4">
          <motion.h1 
            initial={{ opacity: 0, filter: "blur(15px)", y: 40 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 1.8, delay: 0.4 }}
            className="font-cormorant text-5xl sm:text-7xl md:text-9xl font-light text-primary-cream select-none leading-none"
          >
            Adrian
          </motion.h1>
          
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 2, delay: 0.8 }}
            className="font-cormorant text-3xl md:text-5xl italic text-primary-gold block font-light"
          >
            and
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, filter: "blur(15px)", y: 40 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 1.8, delay: 0.6 }}
            className="font-cormorant text-5xl sm:text-7xl md:text-9xl font-light text-primary-cream select-none leading-none"
          >
            Alyssa
          </motion.h1>
        </div>

        {/* Custom elegant quotation block */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 2, delay: 1 }}
          className="max-w-md mx-auto"
        >
          <p className="font-cormorant text-base md:text-lg italic text-primary-cream/80 leading-relaxed">
            "Once in a lifetime, you meet someone who changes everything."
          </p>
          <div className="h-[1px] w-12 bg-primary-gold/40 mx-auto mt-4" />
        </motion.div>
      </motion.div>

      {/* Downward indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-inter text-[8px] tracking-[0.3em] uppercase text-primary-cream">Scroll</span>
        <div className="h-10 w-[1px] bg-linear-to-b from-primary-cream to-transparent" />
      </motion.div>
    </section>
  );
}
