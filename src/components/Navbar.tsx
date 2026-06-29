"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Couple", href: "#couple" },
  { label: "Story", href: "#story" },
  { label: "Event", href: "#event" },
  { label: "Gallery", href: "#gallery" },
  { label: "RSVP", href: "#rsvp" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background glow when scrolling
      setScrolled(window.scrollY > 50);

      // Simple intersection tracker
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const item of NAV_ITEMS) {
        const id = item.href.substring(1);
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      // Works perfectly with Lenis smooth scroll
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.8 }}
      className={`fixed top-6 left-0 right-0 z-40 mx-auto w-fit transition-all duration-500`}
    >
      <div 
        className={`glass-panel flex items-center justify-between gap-1.5 rounded-full px-2 py-1.5 transition-all duration-500 ${
          scrolled ? "bg-secondary-black/85 border-primary-gold/25 shadow-xl scale-95" : "bg-secondary-black/40 border-primary-gold/10"
        }`}
      >
        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const id = item.href.substring(1);
            const isActive = activeSection === id;

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="relative cursor-none px-3.5 py-1.5 font-inter text-[10px] tracking-widest uppercase text-primary-cream/70 hover:text-primary-gold transition-colors duration-300"
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 z-[-1] rounded-full bg-linear-to-b from-primary-gold/15 to-primary-gold/5 border border-primary-gold/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
}
