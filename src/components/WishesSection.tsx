"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const WISHES_ROW_1 = [
  { name: "Jessica & Michael", message: "Congratulations Adrian and Alyssa! May your love grow stronger each passing day. Sending hugs!" },
  { name: "Devon Lane", message: "So happy for you both! Wishing you a lifetime of love, laughter, and endless adventures." },
  { name: "Albert Flores", message: "Wishing you the absolute best on this magical journey. You guys are the perfect match!" },
  { name: "Bessie Cooper", message: "Beautiful couple, beautiful love! Can't wait to celebrate your wedding day with you." }
];

const WISHES_ROW_2 = [
  { name: "Robert Fox", message: "May your marriage be filled with all the sweet ingredients of love, trust, and understanding." },
  { name: "Dianne Russell", message: "Happy wedding day! May God bless your beautiful union with joy and prosperity forever." },
  { name: "Leslie Alexander", message: "Cheers to love, laughter, and your happily ever after! Congratulations, Adrian and Alyssa!" },
  { name: "Kristin Watson", message: "A match made in heaven. Wishing you infinite blessings as you start this beautiful life together." }
];

function WishCard({ name, message }: { name: string; message: string }) {
  return (
    <div className="glass-card flex-none w-[280px] md:w-[350px] p-6 rounded-xl relative overflow-hidden border border-primary-gold/15 shrink-0 mx-4">
      {/* Decorative tiny corner gold heart */}
      <div className="absolute top-4 right-4 text-primary-gold/40">
        <Heart className="h-3 w-3 fill-current" />
      </div>
      
      <p className="font-inter text-xs text-primary-cream/80 leading-relaxed italic mb-4">
        "{message}"
      </p>
      
      <div className="border-t border-primary-gold/10 pt-3">
        <h4 className="font-cormorant text-md font-semibold text-primary-gold tracking-wide">
          {name}
        </h4>
        <span className="font-inter text-[8px] tracking-widest uppercase text-primary-cream/40">Guest</span>
      </div>
    </div>
  );
}

export default function WishesSection() {
  return (
    <section className="relative py-24 bg-secondary-black overflow-hidden select-none">
      {/* Dynamic ambient lights */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 mb-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 0.6, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-inter text-[10px] tracking-[0.3em] uppercase text-primary-gold"
        >
          Guestbook
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-cormorant text-4xl md:text-5xl font-light text-primary-cream mt-4"
        >
          Warm Wishes
        </motion.h2>
        <div className="h-[1px] w-20 bg-primary-gold/30 mx-auto mt-6" />
      </div>

      {/* Infinite Horizontal Scrolling Marquees */}
      <div className="flex flex-col gap-6 relative">
        {/* Row 1 - Moves Left */}
        <div className="flex overflow-hidden w-full relative">
          {/* Fading side overlays to look premium */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-secondary-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-secondary-black to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex"
            animate={{ x: [0, -1000] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {/* Duplicate array to make loop infinite */}
            {[...WISHES_ROW_1, ...WISHES_ROW_1, ...WISHES_ROW_1].map((wish, index) => (
              <WishCard key={`r1-${index}`} name={wish.name} message={wish.message} />
            ))}
          </motion.div>
        </div>

        {/* Row 2 - Moves Right */}
        <div className="flex overflow-hidden w-full relative mt-2">
          {/* Fading side overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-secondary-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-secondary-black to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex"
            animate={{ x: [-1000, 0] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {[...WISHES_ROW_2, ...WISHES_ROW_2, ...WISHES_ROW_2].map((wish, index) => (
              <WishCard key={`r2-${index}`} name={wish.name} message={wish.message} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
