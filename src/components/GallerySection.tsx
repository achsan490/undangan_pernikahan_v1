"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800",
    aspect: "aspect-square",
    title: "Eternal Gaze",
    desc: "A moment frozen in time",
  },
  {
    src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=800",
    aspect: "aspect-[3/4]",
    title: "Chandelier Glow",
    desc: "Dining under the starlight",
  },
  {
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800",
    aspect: "aspect-[4/5]",
    title: "Hand in Hand",
    desc: "Walking towards forever",
  },
  {
    src: "https://images.unsplash.com/photo-1519225495810-7517c296517a?q=80&w=800",
    aspect: "aspect-square",
    title: "The Veil",
    desc: "Purity of standard expectations",
  },
  {
    src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800",
    aspect: "aspect-[3/4]",
    title: "Parisian Romance",
    desc: "Pre-wedding shoot in Paris",
  },
  {
    src: "https://images.unsplash.com/photo-1520854221256-17451cc35953?q=80&w=800",
    aspect: "aspect-[4/3]",
    title: "Joyous Laughter",
    desc: "Candid expressions of love",
  }
];

// Interactive 3D tilt card
function GalleryCard({ img, index, onClick }: { img: typeof IMAGES[0]; index: number; onClick: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Coordinates relative to center of card
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Calculate rotation limits (-15 to 15 deg)
    const rY = (mouseX / (width / 2)) * 10;
    const rX = -(mouseY / (height / 2)) * 10;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={`relative w-full ${img.aspect} rounded-xl overflow-hidden glass-card group cursor-none mb-6`}
    >
      <motion.div
        className="w-full h-full relative"
        animate={{
          rotateX: rotateX,
          rotateY: rotateY,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Background Image */}
        <img
          src={img.src}
          alt={img.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />

        {/* Cinematic Blur Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-secondary-black via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Hover card contents */}
        <div 
          className="absolute inset-0 flex flex-col justify-end p-6 translate-z-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ transform: "translateZ(40px)" }}
        >
          <span className="font-inter text-[9px] tracking-[0.2em] text-primary-gold uppercase">{img.desc}</span>
          <h4 className="font-cormorant text-2xl font-light text-primary-cream mt-1">{img.title}</h4>
          
          <div className="mt-4 flex items-center gap-1.5 text-[9px] font-semibold tracking-widest text-primary-cream uppercase">
            <span>View Fullscreen</span>
            <ZoomIn className="h-3 w-3 text-primary-gold" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative py-32 px-4 md:px-8 bg-secondary-black">
      {/* Background Soft Glow */}
      <div className="absolute bottom-1/4 right-1/2 translate-x-1/2 w-[600px] h-[600px] bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-inter text-[10px] tracking-[0.3em] uppercase text-primary-gold"
          >
            Gallery
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-cormorant text-4xl md:text-6xl font-light text-primary-cream mt-4"
          >
            Moments of Love
          </motion.h2>
          <div className="h-[1px] w-20 bg-primary-gold/30 mx-auto mt-6" />
        </div>

        {/* Masonry Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          {IMAGES.map((img, index) => (
            <GalleryCard
              key={index}
              img={img}
              index={index}
              onClick={() => setSelectedImage(img.src)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-secondary-black/95 p-4 backdrop-blur-md pointer-events-auto"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close trigger button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-primary-cream/60 hover:text-primary-gold transition-colors p-2 cursor-none"
              aria-label="Close image"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Expanded high-res view */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="max-w-[90vw] max-h-[85vh] relative rounded-xl overflow-hidden border border-primary-gold/15"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Selected wedding moment"
                className="max-w-full max-h-[85vh] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
