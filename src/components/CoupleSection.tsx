"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const COUPLE = [
  {
    role: "The Groom",
    name: "Adrian Pratama",
    parentLineage: "First son of Mr. Subiakto Pratama & Mrs. Sekar Pratama",
    desc: "A man of vision, patience, and warmth, Adrian has dedicated himself to creating a legacy of love and trust, finding his anchor in Alyssa.",
    photoUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800",
    instagram: "@adrian.pratama",
  },
  {
    role: "The Bride",
    name: "Alyssa Putri",
    parentLineage: "Second daughter of Mr. Handoyo Putri & Mrs. Amelia Putri",
    desc: "Elegance, compassion, and grace, Alyssa illuminates every room she enters, finding her perfect harbor and lifelong partner in Adrian.",
    photoUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800",
    instagram: "@alyssa.putri",
  }
];

export default function CoupleSection() {
  return (
    <section id="couple" className="relative py-32 px-4 md:px-8 bg-secondary-black">
      {/* Ambient background light */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-inter text-[10px] tracking-[0.3em] uppercase text-primary-gold"
          >
            The Happy Couple
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-cormorant text-4xl md:text-6xl font-light text-primary-cream mt-4"
          >
            Meet Bride & Groom
          </motion.h2>
          <div className="h-[1px] w-20 bg-primary-gold/30 mx-auto mt-6" />
        </div>

        {/* Couple Columns */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {COUPLE.map((person, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.25 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Photo Frame Container */}
              <div className="relative w-72 h-[420px] md:w-80 md:h-[460px] rounded-t-full overflow-hidden border border-primary-gold/25 p-2 bg-secondary-dark mb-8">
                {/* Internal container to clip zooming photo */}
                <div className="w-full h-full rounded-t-full overflow-hidden relative">
                  <img
                    src={person.photoUrl}
                    alt={person.name}
                    className="w-full h-full object-cover grayscale contrast-110 transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:grayscale-0"
                    loading="lazy"
                  />
                  {/* Subtle vignette gradient */}
                  <div className="absolute inset-0 bg-linear-to-t from-secondary-black/80 via-transparent to-transparent" />
                </div>

                {/* Classic Gold Corner Frame Accents */}
                <div className="absolute inset-4 border border-primary-gold/10 pointer-events-none rounded-t-full" />
              </div>

              {/* Text content details */}
              <span className="font-inter text-[9px] tracking-[0.25em] uppercase text-primary-gold mb-2 block">
                {person.role}
              </span>
              
              <h3 className="font-cormorant text-3xl md:text-4xl font-light tracking-wide text-primary-cream">
                {person.name}
              </h3>
              
              <span className="font-cormorant text-sm italic text-primary-gold/75 mt-1 block">
                {person.parentLineage}
              </span>

              <p className="font-inter text-xs text-primary-cream/60 leading-relaxed max-w-sm mt-6 mb-4">
                {person.desc}
              </p>

              <a
                href={`https://instagram.com/${person.instagram.substring(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter text-[10px] tracking-widest uppercase text-primary-cream/40 hover:text-primary-gold transition-colors duration-300 flex items-center gap-1 cursor-none"
              >
                <Heart className="h-3 w-3 fill-current text-primary-gold/50 group-hover:text-primary-gold transition-colors" /> 
                {person.instagram}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
