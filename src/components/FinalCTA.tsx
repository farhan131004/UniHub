"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Institution Details",
    desc: "Share your institution type, size, and the departments requiring uniforms.",
  },
  {
    number: "02",
    title: "Requirement Discussion",
    desc: "Our team connects with you to understand specific needs and timelines.",
  },
  {
    number: "03",
    title: "Catalogue & Design Review",
    desc: "We prepare tailored design recommendations, fabric options, and samples.",
  },
  {
    number: "04",
    title: "Quotation & Timeline",
    desc: "Receive a detailed quote with production schedule and delivery dates.",
  },
];

const stepVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: 18 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "circOut" } },
};

// Linen crosshatch texture (same as WhyChooseUs)
const TEXTURE = [
  "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(101,82,58,0.018) 3px, rgba(101,82,58,0.018) 4px)",
  "repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(101,82,58,0.018) 3px, rgba(101,82,58,0.018) 4px)",
].join(", ");

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F1EEE8 0%, #EAE5DE 100%)" }}
      ref={ref}
    >
      {/* Textile texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: TEXTURE }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-14 lg:gap-20 items-start">

          {/* ── LEFT — Headline + CTAs ─────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: "circOut" }}
            className="lg:sticky lg:top-28"
          >
            <p className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.26em] mb-5">
              Get Started
            </p>

            <h2 className="text-4xl lg:text-[2.75rem] xl:text-[3.25rem] font-black text-navy leading-[1.06] tracking-tight mb-5">
              Let&apos;s discuss your
              <br />
              uniform requirements.
            </h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.6, ease: "circOut" }}
              className="w-10 h-[2px] bg-blue-600 mb-6 origin-left"
            />

            <p className="text-[#5C5650] text-[15px] lg:text-base leading-relaxed mb-10 max-w-md">
              Share your institution details and our team will prepare a
              tailored catalogue, design recommendations, and quotation — within
              24 business hours.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:hello@unihub.in?subject=Consultation%20Request"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-md shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5 group text-[15px]"
              >
                Schedule Consultation
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </a>
              <a
                href="mailto:hello@unihub.in"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[#1C2B4A] font-semibold rounded-xl transition-all border border-[#C8C3BB] hover:border-[#1C2B4A] hover:bg-[#E5E0D8]/50 hover:-translate-y-0.5 text-[15px]"
              >
                Request Catalogue
              </a>
            </div>

            {/* Reassurances */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {["Free consultation", "Sample before bulk", "No hidden charges"].map((item) => (
                <p key={item} className="text-[#9B9690] text-[12px] font-medium flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                  {item}
                </p>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT — Process steps ──────────────────────── */}
          <motion.div
            variants={stepVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative ml-3 border-l border-[#D5D0C9] pl-8 flex flex-col"
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={rowVariants}
                className={`relative py-6 ${i < steps.length - 1 ? "border-b border-[#D5D0C9]" : ""}`}
              >
                {/* Timeline node */}
                <div className="absolute left-0 top-[30px] w-2 h-2 rounded-full bg-blue-500 ring-[3px] ring-[#EAE5DE] -translate-x-[calc(2rem+1px)]" />

                {/* Content */}
                <div>
                  <h3 className="text-[#1C2B4A] font-bold text-[15px] leading-snug mb-1.5 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-[#6B6460] text-[13px] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
