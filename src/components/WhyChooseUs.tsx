"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const advantages = [
  {
    title: "Bulk Manufacturing Capacity",
    body: "From 50 to 50,000 units — consistent quality across every piece in every order.",
  },
  {
    title: "Premium Fabric Standards",
    body: "Sourced exclusively from certified mills with documented durability and wash resistance.",
  },
  {
    title: "Multi-Stage Quality Control",
    body: "Every production batch is inspected at three independent checkpoints before dispatch.",
  },
  {
    title: "Expert Design Consultation",
    body: "Senior consultants guide your institution from initial brief to final specification.",
  },
  {
    title: "Dedicated Account Management",
    body: "A single point of contact manages your engagement from inquiry through to delivery.",
  },
  {
    title: "Nationwide Delivery Network",
    body: "Reliable last-mile logistics serving institutions across all major states, on schedule.",
  },
];

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "circOut" } },
};

// Fine linen crosshatch texture — extremely subtle
const TEXTURE = [
  "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(101,82,58,0.018) 3px, rgba(101,82,58,0.018) 4px)",
  "repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(101,82,58,0.018) 3px, rgba(101,82,58,0.018) 4px)",
].join(", ");

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="why-us"
      className="py-24 relative"
      style={{
        background: "linear-gradient(180deg, #F8F6F3 0%, #F1EEE8 100%)",
      }}
      ref={ref}
    >
      {/* Textile texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: TEXTURE }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-14 lg:gap-24 items-start">

          {/* ── LEFT ──────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "circOut" }}
            className="lg:sticky lg:top-28 relative"
          >
            {/* Faint vertical brand accent */}
            <div className="hidden lg:block absolute -left-5 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600/30 via-blue-600/12 to-transparent pointer-events-none" />

            <p className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.26em] mb-5">
              Why UniHub
            </p>

            <h2 className="text-[2.4rem] lg:text-[2.6rem] font-bold text-navy leading-[1.1] tracking-tight">
              Built for institutional
              <br />
              scale and reliability.
            </h2>

            <div className="w-8 h-px bg-[#C4BFB8] my-6" />

            <p className="text-[#5C5650] text-[15px] leading-relaxed">
              We serve schools, colleges, hospitals, and enterprises across the
              country with the manufacturing infrastructure, design expertise,
              and logistics capability to deliver at any scale — on time, every
              time.
            </p>
          </motion.div>

          {/* ── RIGHT ─────────────────────────────────────── */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="border-t border-[#C8C3BB]"
          >
            {advantages.map((adv, i) => (
              <motion.div
                key={adv.title}
                variants={itemVariants}
                className="group relative pl-4 py-5 border-b border-[#D5D0C9] cursor-default transition-colors duration-150 hover:bg-[#EAE6DF]/50 -mx-2 px-[calc(1rem+0.5rem)] rounded-sm"
              >
                {/* Left accent — slides in on hover */}
                <div className="absolute left-2 top-4 bottom-4 w-[2px] bg-blue-600 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-200" />

                <div className="flex items-baseline justify-between gap-6 mb-1">
                  <h3 className="text-navy font-semibold text-[14px] lg:text-[15px] leading-snug tracking-tight group-hover:text-navy transition-colors duration-150">
                    {adv.title}
                  </h3>
                  <span className="flex-shrink-0 text-[11px] font-semibold text-[#B8B0A8] tabular-nums group-hover:text-blue-500 transition-colors duration-150">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="text-[#6B6460] text-[13px] leading-relaxed pr-10">
                  {adv.body}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
