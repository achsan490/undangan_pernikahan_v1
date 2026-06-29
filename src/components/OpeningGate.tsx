"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen } from "lucide-react";

interface OpeningGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

export default function OpeningGate({ isOpen, onOpen }: OpeningGateProps) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className="fixed inset-0 z-[998] flex flex-col items-center justify-center bg-secondary-black text-primary-cream pointer-events-auto"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            filter: "blur(25px)",
            scale: 1.05,
            transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Parallax background canvas blur effect */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1920')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-linear-to-b from-secondary-black/85 via-secondary-black to-secondary-black" />

          {/* Luxury Border Box ornament */}
          <div className="absolute inset-8 border border-primary-gold/10 pointer-events-none flex flex-col justify-between p-6">
            <div className="flex justify-between w-full">
              <span className="h-4 w-[1px] bg-primary-gold/40" />
              <span className="w-4 h-[1px] bg-primary-gold/40" />
              <span className="h-4 w-[1px] bg-primary-gold/40" />
            </div>
            <div className="flex justify-between w-full items-end">
              <span className="h-4 w-[1px] bg-primary-gold/40" />
              <span className="w-4 h-[1px] bg-primary-gold/40" />
              <span className="h-4 w-[1px] bg-primary-gold/40" />
            </div>
          </div>

          <div className="relative z-10 text-center max-w-xl px-6 flex flex-col items-center justify-center">
            {/* Header branding */}
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 0.5, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="font-inter text-[9px] tracking-[0.4em] uppercase text-primary-gold mb-6"
            >
              Wedding Invitation
            </motion.span>

            {/* Monogram emblem */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 1.5 }}
              className="font-cormorant text-6xl md:text-8xl font-light tracking-wide text-gold-gradient select-none"
            >
              A & A
            </motion.h1>

            {/* Wedding quote */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6, duration: 1.2 }}
              className="font-cormorant text-md italic text-primary-cream mt-6 max-w-md leading-relaxed"
            >
              "Two souls with but a single thought, two hearts that beat as one."
            </motion.p>
            
            <div className="h-[1px] w-12 bg-primary-gold/25 my-8" />

            {/* Recipient Details */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mb-10 text-center"
            >
              <span className="font-inter text-[8px] tracking-widest text-primary-cream/40 uppercase block mb-2">Dear Valued Guest,</span>
              <span className="font-cormorant text-2xl text-primary-cream block font-light tracking-wide">
                Special Guest
              </span>
            </motion.div>

            {/* Interactive Open button */}
            <motion.button
              onClick={onOpen}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary-gold text-secondary-black font-inter text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 hover:bg-primary-cream hover:text-secondary-black shadow-2xl shadow-primary-gold/15 cursor-none"
            >
              Open Invitation 
              <MailOpen className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
