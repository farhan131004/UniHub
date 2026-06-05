"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Category {
  id: string;
  label: string;
  subtitle: string;
  image: string;
  tag?: string;
}

const categories: Category[] = [
  {
    id: "school",
    label: "School Uniforms",
    subtitle: "Kindergarten — Grade 12",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "college",
    label: "College Uniforms",
    subtitle: "Degree & Post-Graduate",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "corporate",
    label: "Corporate Uniforms",
    subtitle: "Business & Enterprise",
    tag: "Most Requested",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "healthcare",
    label: "Healthcare Uniforms",
    subtitle: "Hospitals & Clinics",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "hotel",
    label: "Hotel & Hospitality",
    subtitle: "Front Desk, F&B & Housekeeping",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "industrial",
    label: "Industrial Workwear",
    subtitle: "Factories, Warehouses & Construction",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "sports",
    label: "Sports Uniforms",
    subtitle: "Athletic Kits & Team Wear",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "events",
    label: "Event Uniforms",
    subtitle: "Corporate Events & Special Occasions",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85",
  },
];

// Stagger container
const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "circOut" },
  },
};

function CategoryCard({ category }: { category: Category }) {
  return (
    <motion.div
      variants={rowVariants}
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative w-full h-[200px] lg:h-[240px] rounded-2xl overflow-hidden cursor-pointer bg-slate-950 shadow-sm hover:shadow-2xl hover:shadow-black/30 transition-shadow duration-500"
    >
      {/* ── Photography ───────────────────────────────────────────── */}
      {/* Clipped image container — polygon creates the diagonal cut */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0 0, 74% 0, 84% 100%, 0 100%)",
        }}
      >
        <img
          src={category.image}
          alt={category.label}
          className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Gradient fade at the right edge of the photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent from-40% via-slate-950/50 to-slate-950/90" />
        {/* Subtle top/bottom darkening for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/30" />
      </div>

      {/* ── Diagonal glow line (hover) ─────────────────────────────── */}
      <div
        className="absolute top-0 bottom-0 w-[3px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          left: "74%",
          transform: "skewX(-5.5deg)",
          background:
            "linear-gradient(to bottom, transparent, rgba(96,165,250,0.5) 40%, rgba(96,165,250,0.5) 60%, transparent)",
        }}
      />

      {/* ── Text panel (right side, dark background) ──────────────── */}
      <div className="absolute top-0 right-0 h-full w-[30%] flex flex-col justify-center pl-8 pr-6 lg:pr-10">
        {/* Optional tag */}
        {category.tag && (
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-400 mb-3">
            {category.tag}
          </span>
        )}

        {/* Subtitle */}
        <p className="text-slate-500 text-[11px] lg:text-xs font-medium uppercase tracking-widest mb-2.5 leading-tight">
          {category.subtitle}
        </p>

        {/* Category name */}
        <h3 className="text-white font-bold text-lg lg:text-2xl xl:text-3xl leading-tight tracking-tight mb-4">
          {category.label}
        </h3>

        {/* Explore CTA */}
        <div className="flex items-center gap-1.5 text-slate-500 group-hover:text-blue-400 transition-colors duration-300">
          <span className="text-xs font-semibold uppercase tracking-widest translate-x-0 group-hover:translate-x-0.5 transition-transform">
            Explore
          </span>
          <ArrowUpRight
            size={14}
            className="translate-x-0 -translate-y-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
          />
        </div>
      </div>

      {/* ── Index number (background decoration) ──────────────────── */}
      <div
        className="absolute bottom-3 left-5 text-[80px] lg:text-[100px] font-black text-white/[0.04] leading-none select-none pointer-events-none transition-all duration-500 group-hover:text-white/[0.07]"
        aria-hidden
      >
        {String(categories.indexOf(category) + 1).padStart(2, "0")}
      </div>
    </motion.div>
  );
}

export default function UniformCategories() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="categories" className="py-24 bg-slate-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            Our Services
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-navy leading-tight">
              Uniforms for Every{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                Institution
              </span>
            </h2>
            <p className="text-slate-500 text-base max-w-sm leading-relaxed sm:text-right">
              From school corridors to operating theatres — we craft uniforms
              that carry your institution&apos;s identity.
            </p>
          </div>
          {/* Separator */}
          <div className="mt-8 h-px bg-slate-200" />
        </motion.div>

        {/* Full-width stacked cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col gap-4 lg:gap-5"
        >
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
