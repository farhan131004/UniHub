"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

type Shape = "circle" | "rounded" | "square" | "diamond";

interface Logo {
  name: string;
  symbol: string;
  color: string;
  shape: Shape;
}

const logos: Logo[] = [
  // Schools — blue family
  { name: "Delhi Public School",  symbol: "DPS",  color: "#2563EB", shape: "square"   },
  { name: "St. Xavier's School",  symbol: "SXS",  color: "#1E40AF", shape: "circle"   },
  { name: "DAV Public School",    symbol: "DAV",  color: "#1D4ED8", shape: "rounded"  },
  { name: "Ryan International",   symbol: "RIS",  color: "#2563EB", shape: "circle"   },
  { name: "Kendriya Vidyalaya",   symbol: "KV",   color: "#1E3A8A", shape: "diamond"  },
  // Universities — indigo family
  { name: "KIIT University",      symbol: "KIIT", color: "#6D28D9", shape: "rounded"  },
  { name: "Amity University",     symbol: "AU",   color: "#7C3AED", shape: "circle"   },
  { name: "Manipal Academy",      symbol: "MAHE", color: "#5B21B6", shape: "square"   },
  { name: "SRM University",       symbol: "SRM",  color: "#4C1D95", shape: "rounded"  },
  { name: "Vellore Institute",    symbol: "VIT",  color: "#6D28D9", shape: "circle"   },
  // Healthcare — teal family
  { name: "Apollo Hospitals",     symbol: "AH",   color: "#0D9488", shape: "circle"   },
  { name: "Fortis Healthcare",    symbol: "FH",   color: "#059669", shape: "square"   },
  { name: "Manipal Hospitals",    symbol: "MH",   color: "#047857", shape: "rounded"  },
  { name: "Max Healthcare",       symbol: "MAX",  color: "#065F46", shape: "circle"   },
  { name: "Narayana Health",      symbol: "NH",   color: "#0D9488", shape: "diamond"  },
  // Hospitality — amber family
  { name: "Taj Hotels",           symbol: "TAJ",  color: "#B45309", shape: "diamond"  },
  { name: "ITC Hotels",           symbol: "ITC",  color: "#D97706", shape: "square"   },
  { name: "Oberoi Group",         symbol: "OG",   color: "#92400E", shape: "circle"   },
  { name: "Lemon Tree Hotels",    symbol: "LTH",  color: "#D97706", shape: "rounded"  },
  { name: "Radisson Blu",         symbol: "RBL",  color: "#B45309", shape: "square"   },
  // Corporate — slate family
  { name: "Infosys BPM",          symbol: "INFY", color: "#334155", shape: "circle"   },
  { name: "Wipro Limited",        symbol: "WPR",  color: "#1C2B4A", shape: "rounded"  },
  { name: "HCL Technologies",     symbol: "HCL",  color: "#0F172A", shape: "square"   },
  { name: "TCS Enterprise",       symbol: "TCS",  color: "#334155", shape: "circle"   },
  { name: "Mphasis Ltd",          symbol: "MPH",  color: "#1C2B4A", shape: "diamond"  },
];

const stats = [
  { value: "500+",    label: "Institutions Served"    },
  { value: "50,000+", label: "Uniforms Delivered"     },
  { value: "20+",     label: "Manufacturing Partners" },
  { value: "98%",     label: "Client Retention"       },
];

function LogoMark({ symbol, color, shape }: { symbol: string; color: string; shape: Shape }) {
  const radius = shape === "circle" ? "9999px" : shape === "rounded" ? "10px" : shape === "square" ? "3px" : "6px";
  const isOversized = symbol.length >= 4;

  if (shape === "diamond") {
    return (
      <div className="w-12 h-12 flex items-center justify-center flex-shrink-0 grayscale group-hover:grayscale-0 transition-all duration-400">
        <div
          className="w-9 h-9 flex items-center justify-center"
          style={{
            backgroundColor: color,
            borderRadius: "4px",
            transform: "rotate(45deg)",
          }}
        >
          <span
            className="text-white font-black leading-none"
            style={{
              fontSize: isOversized ? "8px" : "10px",
              transform: "rotate(-45deg)",
              letterSpacing: "0.04em",
            }}
          >
            {symbol}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-12 h-12 flex items-center justify-center flex-shrink-0 grayscale group-hover:grayscale-0 transition-all duration-400"
      style={{ backgroundColor: color, borderRadius: radius }}
    >
      <span
        className="text-white font-black leading-none tracking-[0.03em]"
        style={{ fontSize: isOversized ? "9px" : symbol.length === 3 ? "11px" : "14px" }}
      >
        {symbol}
      </span>
    </div>
  );
}

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03 } },
};

const cellVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35 } },
};

export default function InstitutionsWeServe() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="institutions" className="py-24 bg-parchment" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.26em] mb-4">
            Trusted Across India
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-navy leading-[1.08] tracking-tight mb-5">
            Trusted by institutions across India.
          </h2>
          <div className="w-10 h-px bg-[#C4BFB8] mx-auto mb-5" />
          <p className="text-[#5C5650] text-base lg:text-[17px] leading-relaxed max-w-2xl mx-auto">
            From schools and colleges to healthcare and hospitality organizations,
            institutions trust UniHub for consistent quality, reliable delivery,
            and long-term uniform programs.
          </p>
        </motion.div>

        {/* ── Logo grid ──────────────────────────────────────── */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-[#D5D0C9]"
        >
          {logos.map((logo) => (
            <motion.div
              key={logo.name}
              variants={cellVariants}
              className="group border-b border-r border-[#D5D0C9] flex flex-col items-center justify-center gap-2.5 px-4 py-6 cursor-default hover:bg-[#F0ECE6]/70 transition-colors duration-200"
            >
              <LogoMark symbol={logo.symbol} color={logo.color} shape={logo.shape} />
              <p className="text-[11px] font-medium text-center leading-tight text-[#A8A09A] group-hover:text-[#1C2B4A] transition-colors duration-300 max-w-[100px]">
                {logo.name}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Stats strip ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.55 }}
          className="mt-14 border-t border-[#D5D0C9] pt-10 grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#D5D0C9]"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-6 py-2">
              <p className="text-navy font-black text-3xl lg:text-[2.25rem] leading-none mb-2 tabular-nums">
                {stat.value}
              </p>
              <p className="text-[#6B6460] text-[11px] font-medium uppercase tracking-[0.18em]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
