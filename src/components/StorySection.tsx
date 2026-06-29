"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const MILESTONES = [
  {
    date: "May 2022",
    title: "The First Meeting",
    desc: "A chance encounter in a quiet café in Paris. Under the warm light of spring, our eyes met, and we talked for hours, feeling an immediate connection that felt like coming home.",
    imgUrl: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=800",
  },
  {
    date: "November 2023",
    title: "The Golden Days",
    desc: "Traveling together, sharing dreams, and understanding each other's silences. We realized that our paths were no longer separate, but woven into a singular beautiful tapestry.",
    imgUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800",
  },
  {
    date: "December 2025",
    title: "The Promise",
    desc: "On a snow-swept evening in Kyoto, surrounded by glowing lanterns, Adrian asked Alyssa to spend forever by his side. With tears of joy and full hearts, she promised him her eternity.",
    imgUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800",
  },
  {
    date: "October 2026",
    title: "The Marriage",
    desc: "Today, we stand before our family and friends to exchange vows, starting a new chapter of infinite love, joint exploration, and lifelong companionship. We begin our forever.",
    imgUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800",
  }
];

export default function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="story" ref={containerRef} className="relative py-32 px-4 md:px-8 bg-secondary-black">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        {/* Title */}
        <div className="text-center mb-28">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-inter text-[10px] tracking-[0.3em] uppercase text-primary-gold"
          >
            Our Journey
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-cormorant text-4xl md:text-6xl font-light text-primary-cream mt-4"
          >
            Our Love Story
          </motion.h2>
          <div className="h-[1px] w-20 bg-primary-gold/30 mx-auto mt-6" />
        </div>

        {/* Central timeline scroll bar line */}
        <div className="absolute left-[20px] md:left-1/2 -translate-x-[1px] top-40 bottom-10 w-[2px] bg-primary-gold/10 hidden md:block">
          <motion.div 
            className="w-full h-full bg-linear-to-b from-primary-bronze via-primary-gold to-primary-cream origin-top"
            style={{ scaleY }}
          />
        </div>

        {/* Milestones cards */}
        <div className="space-y-24 relative z-10">
          {MILESTONES.map((stone, index) => {
            const isEven = index % 2 === 0;

            return (
              <div 
                key={index}
                className={`flex flex-col md:flex-row items-center justify-between ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Visual placeholder details */}
                <div className="w-full md:w-[45%] mb-8 md:mb-0">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1 }}
                    className="relative aspect-video rounded-xl overflow-hidden border border-primary-gold/15 glass-card group"
                  >
                    <img
                      src={stone.imgUrl}
                      alt={stone.title}
                      className="w-full h-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-secondary-black/80 via-transparent to-transparent" />
                  </motion.div>
                </div>

                {/* Vertical timeline node indicator (central circle) */}
                <div className="absolute left-[10px] md:left-1/2 -translate-x-[11px] h-6 w-6 rounded-full bg-secondary-black border-2 border-primary-gold flex items-center justify-center hidden md:flex">
                  <div className="h-2 w-2 rounded-full bg-primary-gold" />
                </div>

                {/* Text story content details */}
                <div className="w-full md:w-[45%] text-left md:px-6">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: 0.2 }}
                  >
                    <span className="font-inter text-[10px] tracking-widest text-primary-gold uppercase font-semibold">
                      {stone.date}
                    </span>
                    
                    <h3 className="font-cormorant text-2xl md:text-3xl font-light text-primary-cream mt-2 mb-4">
                      {stone.title}
                    </h3>
                    
                    <p className="font-inter text-xs text-primary-cream/60 leading-relaxed">
                      {stone.desc}
                    </p>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
