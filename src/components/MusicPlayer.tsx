"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Music, SkipForward } from "lucide-react";
import { motion } from "framer-motion";

const TRACKS = [
  {
    title: "Gymnopédie No. 1 (Romantic Piano)",
    artist: "Erik Satie",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", // Dreamy, high-end romantic piano
  },
  {
    title: "Prelude in C Major (Classical)",
    artist: "J.S. Bach",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Elegant, traditional luxury harp/piano vibe
  }
];

interface MusicPlayerProps {
  playTriggered: boolean;
}

export default function MusicPlayer({ playTriggered }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);

  const activeTrack = TRACKS[currentTrackIndex];

  // Auto-play trigger from the invitation opening gate
  useEffect(() => {
    if (playTriggered && audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Autoplay blocked or failed:", err));
    }
  }, [playTriggered]);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // When track index changes, reload and play
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [currentTrackIndex]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Playback error:", err));
    }
  };

  const handleNextTrack = () => {
    setIsPlaying(false);
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    // Give it a tiny delay to load before playing
    setTimeout(() => {
      setIsPlaying(true);
    }, 150);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration || 1;
      setProgress((current / duration) * 100);
    }
  };

  const handleAudioEnded = () => {
    handleNextTrack();
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center">
      {/* Native HTML5 Audio Element to prevent ghost instances */}
      <audio
        ref={audioRef}
        src={activeTrack.url}
        loop
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleAudioEnded}
      />

      {/* Floating Player Body */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="glass-card flex items-center gap-4 rounded-full px-4 py-2.5 max-w-[340px] md:max-w-md pointer-events-auto"
      >
        {/* Animated Album Art */}
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-primary-gold/30 bg-secondary-dark">
          <motion.div
            className="flex h-full w-full items-center justify-center bg-radial from-primary-gold/20 to-transparent"
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <Music className="h-4 w-4 text-primary-gold" />
          </motion.div>
          
          {/* Glowing dot in center */}
          <div className="absolute inset-0 m-auto h-2 w-2 rounded-full border border-secondary-black bg-primary-gold" />
        </div>

        {/* Track info & equalizer */}
        <div className="flex flex-col pr-2">
          <span className="font-cormorant text-xs font-semibold tracking-wider text-primary-cream truncate max-w-[120px] md:max-w-[150px]">
            {activeTrack.title}
          </span>
          <span className="font-inter text-[9px] tracking-widest text-primary-cream/50 truncate max-w-[120px] md:max-w-[150px] uppercase">
            {activeTrack.artist}
          </span>
          
          {/* Progress bar */}
          <div className="mt-1.5 h-[2px] w-24 overflow-hidden rounded-full bg-primary-gold/10">
            <div
              className="h-full bg-primary-gold transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Equalizer Visualizer Bars */}
        <div className="hidden sm:flex items-end gap-[2px] h-4 w-8 px-1 shrink-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-[2px] bg-primary-gold/80 rounded-t-[1px]"
              animate={{
                height: isPlaying ? [2, 16, 4, 12, 2][(i + currentTrackIndex) % 5] : 2
              }}
              transition={{
                duration: 0.8 + i * 0.1,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
              style={{ height: "2px" }}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 border-l border-primary-gold/10 pl-3">
          <button
            onClick={togglePlay}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-gold/10 text-primary-gold transition hover:bg-primary-gold/25 cursor-none"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current translate-x-[1px]" />
            )}
          </button>
          
          <button
            onClick={handleNextTrack}
            className="flex h-7 w-7 items-center justify-center rounded-full text-primary-cream/60 transition hover:text-primary-gold cursor-none"
            aria-label="Next track"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>

          {/* Volume button and slider container */}
          <div className="relative flex items-center group/vol">
            <button
              onClick={toggleMute}
              className="flex h-7 w-7 items-center justify-center rounded-full text-primary-cream/60 transition hover:text-primary-gold cursor-none"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
            
            {/* Hidden volume slide, visible on hover */}
            <div className="hidden group-hover/vol:block md:group-hover/vol:inline-block w-0 group-hover/vol:w-16 h-7 transition-all duration-300 overflow-hidden pr-2">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(parseFloat(e.target.value));
                  if (isMuted) setIsMuted(false);
                }}
                className="w-full h-1 accent-primary-gold bg-primary-gold/20 rounded-lg cursor-none"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
