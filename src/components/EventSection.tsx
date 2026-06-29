"use client";

import React from "react";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const EVENTS = [
  {
    title: "Akad Nikah",
    subtitle: "The Holy Matrimony",
    date: "Saturday, October 10, 2026",
    time: "09:00 AM - 11:00 AM (WIB)",
    venue: "The Ritz-Carlton Glass Pavilion",
    address: "Jl. DR. Ide Anak Agung Gde Agung No.1, Mega Kuningan, Jakarta",
    mapUrl: "https://maps.google.com/?q=The+Ritz-Carlton+Mega+Kuningan+Jakarta",
    calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Akad+Nikah+Adrian+%26+Alyssa&dates=20261010T020000Z/20261010T040000Z&details=The+Holy+Matrimony+of+Adrian+and+Alyssa&location=The+Ritz-Carlton+Mega+Kuningan+Jakarta",
  },
  {
    title: "Wedding Reception",
    subtitle: "The Grand Celebration",
    date: "Saturday, October 10, 2026",
    time: "07:00 PM - 10:00 PM (WIB)",
    venue: "The Grand Ballroom, Ritz-Carlton",
    address: "Jl. DR. Ide Anak Agung Gde Agung No.1, Mega Kuningan, Jakarta",
    mapUrl: "https://maps.google.com/?q=The+Ritz-Carlton+Mega+Kuningan+Jakarta",
    calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+Reception+Adrian+%26+Alyssa&dates=20261010T120000Z/20261010T150000Z&details=Wedding+Reception+of+Adrian+and+Alyssa&location=The+Ritz-Carlton+Mega+Kuningan+Jakarta",
  }
];

export default function EventSection() {
  return (
    <section id="event" className="relative py-32 px-4 md:px-8 bg-secondary-black">
      {/* Background radial soft light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-inter text-[10px] tracking-[0.3em] uppercase text-primary-gold"
          >
            The Celebration
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-cormorant text-4xl md:text-6xl font-light text-primary-cream mt-4"
          >
            Time & Location
          </motion.h2>
          <div className="h-[1px] w-20 bg-primary-gold/30 mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {EVENTS.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass-card flex flex-col justify-between p-8 md:p-12 rounded-2xl relative overflow-hidden"
            >
              {/* Gold light corner reflection effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-primary-gold/10 to-transparent blur-2xl pointer-events-none" />

              <div>
                <span className="font-inter text-[10px] tracking-widest uppercase text-primary-gold/60">
                  {event.subtitle}
                </span>
                <h3 className="font-cormorant text-3xl font-light text-primary-cream mt-2 mb-8">
                  {event.title}
                </h3>

                <div className="space-y-6">
                  {/* Date */}
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary-gold/10 text-primary-gold">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-inter text-[10px] tracking-wider uppercase text-primary-cream/40 block">Date</span>
                      <span className="font-cormorant text-lg text-primary-cream">{event.date}</span>
                    </div>
                  </div>

                  {/* Time */}
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary-gold/10 text-primary-gold">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-inter text-[10px] tracking-wider uppercase text-primary-cream/40 block">Time</span>
                      <span className="font-cormorant text-lg text-primary-cream">{event.time}</span>
                    </div>
                  </div>

                  {/* Venue */}
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary-gold/10 text-primary-gold">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-inter text-[10px] tracking-wider uppercase text-primary-cream/40 block">Venue</span>
                      <span className="font-cormorant text-lg text-primary-cream">{event.venue}</span>
                      <span className="font-inter text-xs text-primary-cream/50 mt-1 block leading-relaxed">{event.address}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-12 pt-8 border-t border-primary-gold/10 flex flex-wrap gap-4">
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-gold text-secondary-black font-inter text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 hover:bg-primary-cream hover:text-secondary-black shadow-lg shadow-primary-gold/10 cursor-none"
                >
                  View Location <MapPin className="h-3 w-3" />
                </a>

                <a
                  href={event.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary-gold/20 text-primary-gold font-inter text-[11px] tracking-widest uppercase transition-all duration-300 hover:bg-primary-gold/10 hover:border-primary-gold cursor-none"
                >
                  Add to Calendar <Calendar className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Premium Location Map Embed */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 glass-card rounded-2xl overflow-hidden h-[350px] relative"
        >
          {/* Ritz-Carlton Jakarta Premium styled maps embed */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.257002013894!2d106.82470701074211!3d-6.2298135937324835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3fbfe940c31%3A0xe543e06abddcfc0f!2sThe%20Ritz-Carlton%20Jakarta%2C%20Mega%20Kuningan!5e0!3m2!1sen!2sid!4v1719665000000!5m2!1sen!2sid"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full grayscale"
          />
          {/* Overlay gradient mask */}
          <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-secondary-black/50 via-transparent to-secondary-black/20" />
        </motion.div>
      </div>
    </section>
  );
}
