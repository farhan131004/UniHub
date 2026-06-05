"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CalendarCheck, BookOpen } from "lucide-react";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-28 bg-navy relative overflow-hidden" ref={ref}>
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-blue-900/30 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/15 border border-amber-500/25 rounded-full text-amber-400 text-sm font-semibold mb-8"
        >
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
          Start Your Uniform Program Today
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6"
        >
          Ready to Upgrade Your Institution&apos;s{" "}
          <span className="bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
            Uniform Program?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-slate-300 text-lg mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Join 500+ institutions that trust UniHub for quality uniforms, fast
          delivery, and end-to-end service. Get your custom catalogue and quote
          in 24 hours.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <a
            href="mailto:hello@unihub.in"
            className="flex items-center gap-2.5 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-1 group text-base"
          >
            <BookOpen size={19} />
            Request Catalogue
            <ArrowRight
              size={17}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="mailto:hello@unihub.in?subject=Consultation%20Request"
            className="flex items-center gap-2.5 px-8 py-4 bg-white/10 hover:bg-white/18 text-white font-bold rounded-xl transition-all border border-white/20 hover:border-white/35 hover:-translate-y-1 text-base"
          >
            <CalendarCheck size={19} />
            Book Consultation
          </a>
        </motion.div>

        {/* Trust marks */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 text-slate-500 text-sm"
        >
          {[
            "✓ Free Design Consultation",
            "✓ Sample Before Bulk",
            "✓ No Hidden Charges",
            "✓ Nationwide Delivery",
          ].map((item) => (
            <span key={item} className="text-slate-400 font-medium">
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
