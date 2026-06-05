"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  institution: string;
  initial: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "UniHub completely transformed how we manage our school's uniform program. The quality is outstanding — parents and students love the fabric, and the embroidery on our school crest is perfect. The entire process from design to delivery was smooth and professional.",
    name: "Radhika Sharma",
    role: "Principal",
    institution: "Delhi Public School, Noida",
    initial: "R",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "As HR Director, sourcing 2,000+ employee uniforms used to be a logistics nightmare. UniHub assigned us a dedicated account manager who handled everything — from design approvals to sizing and delivery. First-class service that saved us weeks of work.",
    name: "Arjun Mehta",
    role: "HR Director",
    institution: "Infosys BPM, Bengaluru",
    initial: "A",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "We needed anti-microbial scrubs, doctor coats, and admin wear for 800+ staff across three departments. UniHub delivered exactly what we specified, on time, and within budget. The fabric quality has held up beautifully through industrial washing cycles.",
    name: "Dr. Priya Nair",
    role: "Administrator",
    institution: "Apollo Hospitals, Chennai",
    initial: "P",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="py-24 bg-linen" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.24em] mb-4">
            Client Stories
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-5">
            Trusted by Institutions{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Nationwide
            </span>
          </h2>
          <p className="text-[#5C5650] text-lg max-w-2xl mx-auto">
            Hear from the principals, HR directors, and administrators who rely
            on UniHub for their uniform programs.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: "circOut" }}
              whileHover={{ y: -4 }}
              className="group bg-parchment border border-[#D5D0C9] rounded-2xl p-7 hover:shadow-xl hover:shadow-[#C4BFB8]/40 transition-all duration-300 relative overflow-hidden"
            >
              {/* Opening mark */}
              <div className="text-[#C8C3BB] text-5xl font-serif leading-none mb-4 select-none">
                &ldquo;
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {[...Array(t.rating)].map((_, idx) => (
                  <span key={idx} className="text-amber-500 text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-[#6B6460] text-sm leading-7 mb-7">
                {t.quote}
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-[#D5D0C9]">
                <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">
                    {t.initial}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-[#1C2B4A] text-sm">{t.name}</p>
                  <p className="text-[#5C5650] text-xs">{t.role}</p>
                  <p className="text-blue-600 text-xs font-medium mt-0.5">
                    {t.institution}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
