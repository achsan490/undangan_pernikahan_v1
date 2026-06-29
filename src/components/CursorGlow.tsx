"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Custom cursor position using Framer Motion motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Spring configurations for buttery smooth lag effect (Awwwards-style)
  const springConfig = { damping: 40, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if device supports hover interactions (desktops)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16);
      mouseY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("button") || 
        target.closest("a") || 
        target.classList.contains("interactive-hover")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Cinematic aura glow - soft blur */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-radial from-primary-gold/15 to-transparent blur-md"
        style={{
          x: cursorX,
          y: cursorY,
          width: isHovered ? 120 : 32,
          height: isHovered ? 120 : 32,
          translateX: isHovered ? -44 : 0,
          translateY: isHovered ? -44 : 0,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      />
      {/* Crisp golden point core */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-primary-gold"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: 12,
          translateY: 12,
          scale: isHovered ? 4 : 1,
        }}
        animate={{
          backgroundColor: isHovered ? "rgba(212, 175, 55, 0.4)" : "rgba(212, 175, 55, 1)",
          border: isHovered ? "1px solid rgba(212, 175, 55, 0.8)" : "none",
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
