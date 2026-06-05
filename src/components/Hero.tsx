"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_PHOTO =
  "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1400&q=85";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-navy flex items-center overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-64 -right-64 w-[800px] h-[800px] rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute -bottom-64 -left-64 w-[600px] h-[600px] rounded-full bg-blue-900/25 blur-[100px]" />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Desktop layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_auto] gap-0 items-center min-h-screen lg:min-h-0 lg:py-36">

          {/* Left — Text content */}
          <div className="max-w-2xl py-28 lg:py-0">
            {/* Label */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-blue-400 text-xs font-bold uppercase tracking-[0.2em] mb-6"
            >
              Uniform Solutions Partner
            </motion.p>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-7"
            >
              Premium Uniform
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">
                Solutions
              </span>
              <br />
              for Institutions
            </motion.h1>

            {/* Divider line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="w-16 h-px bg-blue-600 mb-7 origin-left"
            />

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="text-slate-400 text-lg leading-relaxed mb-10 max-w-lg"
            >
              Custom uniforms for schools, colleges, corporates, hospitals,
              hotels, and industrial institutions — designed with precision,
              delivered at scale.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#catalogue"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-600/45 hover:-translate-y-0.5 group"
              >
                View Catalogue
                <ArrowRight
                  size={17}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-white font-semibold rounded-xl transition-all border border-white/15 hover:border-white/30 hover:bg-white/6 hover:-translate-y-0.5"
              >
                Request Consultation
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="mt-14 flex items-center gap-8 divide-x divide-white/10"
            >
              {[
                { value: "500+", label: "Institutions" },
                { value: "50K+", label: "Uniforms Delivered" },
                { value: "98%", label: "Satisfaction Rate" },
              ].map((stat) => (
                <div key={stat.label} className="pl-8 first:pl-0">
                  <p className="text-white font-bold text-2xl leading-none mb-1">
                    {stat.value}
                  </p>
                  <p className="text-slate-500 text-xs font-medium tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Photography panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 1.0 }}
            className="hidden lg:block relative w-[420px] xl:w-[500px] h-[580px] flex-shrink-0 rounded-2xl overflow-hidden"
          >
            {/* Photo */}
            <img
              src={HERO_PHOTO}
              alt="Premium uniform craftsmanship"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Left edge gradient blending into dark background */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/30 to-transparent" />
            {/* Subtle bottom fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />

            {/* Corner accent */}
            <div className="absolute top-5 right-5 w-8 h-8 border-t-2 border-r-2 border-white/20 rounded-tr-sm" />
            <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-white/20 rounded-bl-sm" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown className="text-slate-600" size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
