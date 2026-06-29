"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // organic loading duration simulation
    let currentProgress = 0;
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 8) + 2; // random increments
      currentProgress = Math.min(currentProgress + increment, 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            onComplete();
          }, 800); // Wait for fade-out exit animation
        }, 600);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-secondary-black"
          initial={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ 
            opacity: 0, 
            filter: "blur(20px)",
            y: -50,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Subtle background ambient glow */}
          <div className="absolute inset-0 bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />

          {/* Luxury Monogram Reveal */}
          <div className="relative mb-8 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="flex items-center justify-center"
            >
              {/* Elegant Gold Emblem */}
              <svg
                width="120"
                height="120"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-primary-gold opacity-90"
              >
                <motion.path
                  d="M30 75 L50 25 L70 75 M37 57 L63 57"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                />
                <motion.path
                  d="M40 78 L60 28 L80 78 M47 60 L73 60"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="opacity-40"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
                />
                <circle cx="50" cy="50" r="44" stroke="#D4AF37" strokeWidth="0.5" strokeDasharray="3 3" />
              </svg>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.8, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="font-cormorant text-xs tracking-[0.4em] uppercase text-primary-cream mt-6"
            >
              Adrian & Alyssa
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 1.2, delay: 1 }}
              className="font-inter text-[9px] tracking-[0.2em] uppercase text-primary-cream mt-2"
            >
              The Union of Two Hearts
            </motion.p>
          </div>

          {/* Luxury Loading Percentage Indicator */}
          <div className="relative mt-8 w-48 overflow-hidden">
            <div className="flex items-baseline justify-between mb-2">
              <span className="font-inter text-[9px] tracking-widest text-primary-gold/50 uppercase">Loading</span>
              <span className="font-cormorant text-lg font-light text-primary-cream/80">{progress}%</span>
            </div>
            {/* Progress line */}
            <div className="h-[1px] w-full bg-primary-gold/10">
              <motion.div 
                className="h-full bg-linear-to-r from-primary-bronze to-primary-gold" 
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
