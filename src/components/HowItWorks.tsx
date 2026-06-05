"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  type TouchEvent,
} from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const AUTOPLAY_MS = 5000;

interface Step {
  number: string;
  title: string;
  description: string;
  image: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Browse Catalogue",
    description:
      "Explore our extensive catalogue of designs, fabrics, cuts, and institution-specific uniform collections. Our team walks you through every option available for your sector.",
    image:
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=1600&q=85",
  },
  {
    number: "02",
    title: "Customize Design",
    description:
      "Work directly with our design consultants to select colors, branding, embroidery, patterns, logo placement, and any custom requirements specific to your institution.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=85",
  },
  {
    number: "03",
    title: "Material Selection",
    description:
      "Choose from 30+ certified fabric options — cotton blends, anti-microbial, moisture-wicking, flame-resistant, and stretch fabrics — matched to your environment and climate.",
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1600&q=85",
  },
  {
    number: "04",
    title: "Manufacturing",
    description:
      "Production begins through our network of certified tailoring partners. Every batch undergoes multi-stage quality checks before the next stage of production.",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&q=85",
  },
  {
    number: "05",
    title: "Bulk Delivery",
    description:
      "Finished uniforms are quality-inspected, size-sorted, labelled, and delivered in bulk directly to your institution — on schedule, every time.",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1600&q=85",
  },
];

// Cinematic fade + pan variants for the image layer
const imgVariants: Variants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 60 : -60,
    scale: 1.04,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      opacity: { duration: 0.55, ease: "easeOut" },
      x: { duration: 0.7, ease: "circOut" },
      scale: { duration: 0.7, ease: "circOut" },
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -50 : 50,
    scale: 0.97,
    transition: { duration: 0.4, ease: "easeIn" },
  }),
};

// Text fade variants
const textVariants: Variants = {
  enter: { opacity: 0, y: 18 },
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.15, ease: "circOut" },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

export default function HowItWorks() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  // incrementing key forces the CSS progress animation to restart
  const [progressKey, setProgressKey] = useState(0);

  const navigate = useCallback(
    (index: number, dir?: number) => {
      const d = dir ?? (index > current ? 1 : -1);
      setDirection(d);
      setCurrent(index);
      setProgressKey((k) => k + 1);
    },
    [current]
  );

  const goNext = useCallback(
    () => navigate((current + 1) % steps.length, 1),
    [current, navigate]
  );

  const goPrev = useCallback(
    () => navigate((current - 1 + steps.length) % steps.length, -1),
    [current, navigate]
  );

  // Auto-play — pause when hovered
  useEffect(() => {
    if (isHovered) return;
    const id = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [isHovered, goNext]);

  // Touch / swipe support
  const touchStartX = useRef(0);
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ─────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <p className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em] mb-3">
              The Process
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-navy leading-tight">
              How It Works
            </h2>
          </div>
          <p className="text-slate-500 text-base max-w-sm leading-relaxed sm:text-right">
            A seamless journey from design selection to final delivery.
          </p>
        </div>

        {/* ── Carousel ──────────────────────────────────────────── */}
        <div
          className="relative rounded-3xl overflow-hidden bg-slate-950 shadow-2xl shadow-slate-900/40"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* ── Photography ─────────────────────────────────────── */}
          <div
            className="relative h-[280px] sm:h-[380px] lg:h-[520px] overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Slide images */}
            <AnimatePresence custom={direction} initial={false}>
              <motion.div
                key={current}
                custom={direction}
                variants={imgVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0"
              >
                <img
                  src={steps[current].image}
                  alt={steps[current].title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Fixed gradient overlays (stay during transition) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, #020617 0%, rgba(2,6,23,0.15) 55%, transparent 100%)",
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, rgba(2,6,23,0.4) 0%, transparent 50%)",
              }}
            />

            {/* Step counter — top left */}
            <div className="absolute top-5 left-7 z-10 select-none">
              <span className="text-white/40 text-xs font-mono tracking-[0.22em] uppercase">
                {steps[current].number}&nbsp;/&nbsp;
                {String(steps.length).padStart(2, "0")}
              </span>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={goPrev}
              aria-label="Previous step"
              className="absolute left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-blue-600 border border-white/10 hover:border-blue-500 flex items-center justify-center text-white transition-all duration-200 backdrop-blur-sm hover:scale-105"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={goNext}
              aria-label="Next step"
              className="absolute right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-blue-600 border border-white/10 hover:border-blue-500 flex items-center justify-center text-white transition-all duration-200 backdrop-blur-sm hover:scale-105"
            >
              <ChevronRight size={18} />
            </button>

            {/* Pause indicator on hover */}
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-4 right-6 z-10"
              >
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
                  <div className="w-2 h-2.5 flex gap-0.5">
                    <div className="w-[3px] h-full bg-white/50 rounded-sm" />
                    <div className="w-[3px] h-full bg-white/50 rounded-sm" />
                  </div>
                  <span className="text-white/50 text-[10px] font-medium tracking-wide">
                    Paused
                  </span>
                </div>
              </motion.div>
            )}
          </div>

          {/* ── Info panel ──────────────────────────────────────── */}
          <div className="grid grid-cols-[72px_1fr] sm:grid-cols-[110px_1fr] lg:grid-cols-[160px_1fr] border-t border-white/[0.06]">

            {/* Left column — large step number */}
            <div className="flex items-center justify-center border-r border-white/[0.06] p-5 lg:p-8">
              <AnimatePresence mode="wait">
                <motion.span
                  key={current}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="text-[48px] sm:text-[64px] lg:text-[88px] font-black text-white/[0.08] leading-none tabular-nums select-none"
                >
                  {steps[current].number}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Right column — title, description, progress */}
            <div className="p-5 sm:p-7 lg:p-10">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={textVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <p className="text-blue-500 text-[10px] font-bold uppercase tracking-[0.22em] mb-2.5">
                    Step {steps[current].number}
                  </p>
                  <h3 className="text-white font-bold text-xl sm:text-2xl lg:text-3xl tracking-tight mb-2.5 leading-snug">
                    {steps[current].title}
                  </h3>
                  <p className="text-slate-400 text-sm lg:text-[15px] leading-relaxed max-w-2xl">
                    {steps[current].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Progress segments */}
              <div className="flex items-center gap-1.5 mt-5 lg:mt-7">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => navigate(i)}
                    aria-label={`Go to step ${i + 1}`}
                    className="relative flex-1 h-[3px] rounded-full bg-white/10 overflow-hidden hover:bg-white/20 transition-colors"
                  >
                    {/* Completed steps */}
                    {i < current && (
                      <div className="absolute inset-0 bg-blue-500" />
                    )}
                    {/* Active step — CSS animation for smooth fill, pauses on hover */}
                    {i === current && (
                      <div
                        key={`${progressKey}-${isHovered ? "paused" : "running"}`}
                        className="absolute left-0 top-0 h-full bg-blue-500 rounded-full"
                        style={{
                          animation: `progressFill ${AUTOPLAY_MS}ms linear forwards`,
                          animationPlayState: isHovered ? "paused" : "running",
                        }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Thumbnail strip ───────────────────────────────────── */}
        <div className="grid grid-cols-5 gap-3 mt-4">
          {steps.map((step, i) => (
            <button
              key={i}
              onClick={() => navigate(i)}
              className={`group relative rounded-xl overflow-hidden aspect-video transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                i === current
                  ? "ring-2 ring-blue-500 ring-offset-2 ring-offset-white scale-[1.02]"
                  : "opacity-45 hover:opacity-75 hover:scale-[1.01]"
              }`}
            >
              <img
                src={step.image}
                alt={step.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay */}
              <div
                className={`absolute inset-0 transition-opacity duration-300 ${
                  i === current ? "bg-blue-900/20" : "bg-black/50"
                }`}
              />
              {/* Step label */}
              <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-[9px] sm:text-[10px] font-semibold leading-tight truncate">
                  {step.title}
                </p>
              </div>
              {/* Active indicator dot */}
              {i === current && (
                <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-blue-400" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
