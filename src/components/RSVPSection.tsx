"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, User, Users, Mail, MessageSquare, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export default function RSVPSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attendance: "attending",
    guests: "1",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setIsLoading(true);

    // Simulate luxury API submit
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);

      // Trigger premium gold confetti explosion
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#D4AF37", "#C6A76D", "#FAF7F2"],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#D4AF37", "#C6A76D", "#FAF7F2"],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="rsvp" className="relative py-32 px-4 md:px-8 bg-secondary-black">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-inter text-[10px] tracking-[0.3em] uppercase text-primary-gold"
          >
            RSVP
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-cormorant text-4xl md:text-6xl font-light text-primary-cream mt-4"
          >
            Join Our Joy
          </motion.h2>
          <div className="h-[1px] w-20 bg-primary-gold/30 mx-auto mt-6" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="rsvp-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Attendance Toggle Card Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <label 
                    className={`flex flex-col items-center justify-center p-6 rounded-xl border cursor-none transition-all duration-300 ${
                      formData.attendance === "attending" 
                        ? "bg-primary-gold/10 border-primary-gold text-primary-gold" 
                        : "bg-secondary-dark/40 border-primary-gold/10 text-primary-cream/60 hover:border-primary-gold/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="attending"
                      checked={formData.attendance === "attending"}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span className="font-cormorant text-2xl font-light">Will Attend</span>
                    <span className="font-inter text-[9px] tracking-widest uppercase mt-2 opacity-60">Attending</span>
                  </label>

                  <label 
                    className={`flex flex-col items-center justify-center p-6 rounded-xl border cursor-none transition-all duration-300 ${
                      formData.attendance === "absent" 
                        ? "bg-primary-gold/10 border-primary-gold text-primary-gold" 
                        : "bg-secondary-dark/40 border-primary-gold/10 text-primary-cream/60 hover:border-primary-gold/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="absent"
                      checked={formData.attendance === "absent"}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span className="font-cormorant text-2xl font-light">Cannot Attend</span>
                    <span className="font-inter text-[9px] tracking-widest uppercase mt-2 opacity-60">Regretfully Decline</span>
                  </label>
                </div>

                {/* Input Fields */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-primary-gold/40">
                      <User className="h-4 w-4" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Full Name"
                      className="glass-input w-full pl-11 pr-4 py-3.5 font-inter text-sm cursor-none"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-primary-gold/40">
                      <Mail className="h-4 w-4" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className="glass-input w-full pl-11 pr-4 py-3.5 font-inter text-sm cursor-none"
                    />
                  </div>
                </div>

                {formData.attendance === "attending" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="relative"
                  >
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-primary-gold/40">
                      <Users className="h-4 w-4" />
                    </div>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="glass-input w-full pl-11 pr-4 py-3.5 font-inter text-sm cursor-none appearance-none"
                    >
                      <option value="1" className="bg-secondary-black">1 Guest</option>
                      <option value="2" className="bg-secondary-black">2 Guests</option>
                      <option value="3" className="bg-secondary-black">3 Guests</option>
                      <option value="4" className="bg-secondary-black">4 Guests</option>
                    </select>
                  </motion.div>
                )}

                {/* Wishes textarea */}
                <div className="relative">
                  <div className="absolute top-3.5 left-3.5 pointer-events-none text-primary-gold/40">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Send wedding greetings and wishes..."
                    className="glass-input w-full pl-11 pr-4 py-3.5 font-inter text-sm cursor-none resize-none"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-primary-gold text-secondary-black font-inter text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:bg-primary-cream hover:text-secondary-black disabled:opacity-50 relative overflow-hidden shadow-lg shadow-primary-gold/10 cursor-none"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-secondary-black" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending Response...
                      </span>
                    ) : (
                      <>
                        Confirm RSVP <Sparkles className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="rsvp-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", duration: 0.8 }}
                className="text-center py-12 flex flex-col items-center justify-center"
              >
                <div className="h-16 w-16 rounded-full bg-primary-gold/10 border border-primary-gold flex items-center justify-center text-primary-gold mb-6 animate-pulse-glow">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-cormorant text-3xl font-light text-primary-cream mb-4">
                  Response Received Successfully
                </h3>
                <p className="font-inter text-xs text-primary-cream/60 max-w-sm mx-auto leading-relaxed mb-8">
                  Thank you for confirming your presence. Your response and warm wishes have been added to our wedding guestbook.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-primary-gold/20 text-primary-gold font-inter text-[10px] tracking-widest uppercase transition-all duration-300 hover:bg-primary-gold/10 cursor-none"
                >
                  Edit Response
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
