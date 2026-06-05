"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  institution: string;
  initial: string;
  color: string;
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
    color: "from-blue-500 to-blue-700",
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
    color: "from-violet-500 to-violet-700",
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
    color: "from-emerald-500 to-emerald-700",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="py-24 bg-blue-50/50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 border border-blue-200 rounded-full text-blue-700 text-xs font-semibold uppercase tracking-wider mb-4">
            Client Stories
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-5">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Institutions
            </span>{" "}
            Nationwide
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Hear from the principals, HR directors, and administrators who rely
            on UniHub for their uniform programs.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "circOut" }}
              whileHover={{ y: -5 }}
              className="group bg-white border border-slate-100 rounded-2xl p-7 hover:shadow-2xl hover:shadow-blue-100/60 transition-all duration-300 relative overflow-hidden"
            >
              {/* Quote icon */}
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                <Quote size={18} className="text-blue-600" />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-base">
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-600 text-sm leading-7 mb-7 relative">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                <div
                  className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0 shadow-md`}
                >
                  <span className="text-white font-bold text-base">
                    {t.initial}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                  <p className="text-blue-600 text-xs font-medium mt-0.5">
                    {t.institution}
                  </p>
                </div>
              </div>

              {/* Background gradient hover */}
              <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
