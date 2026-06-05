"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const DIAG = 60; // px — consistent diagonal offset across all rows

interface PanelDef {
  id: string;
  label: string;
  subtitle: string;
  image: string;
  clip: "right" | "both" | "left";
  widthPct: number;
  isFirst: boolean;
  zIndex: number;
}

const ROW1: PanelDef[] = [
  {
    id: "fabric",
    label: "Fabric Selection",
    subtitle: "30+ Certified Materials",
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1400&q=85",
    clip: "right",
    widthPct: 56,
    isFirst: true,
    zIndex: 1,
  },
  {
    id: "color",
    label: "Color Options",
    subtitle: "Custom Palette Matching",
    image:
      "https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?auto=format&fit=crop&w=1400&q=85",
    clip: "left",
    widthPct: 44,
    isFirst: false,
    zIndex: 2,
  },
];

const ROW2: PanelDef[] = [
  {
    id: "patterns",
    label: "Patterns & Prints",
    subtitle: "Woven & Embossed",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85",
    clip: "right",
    widthPct: 32,
    isFirst: true,
    zIndex: 1,
  },
  {
    id: "embroidery",
    label: "Logo Embroidery",
    subtitle: "Precision Brand Placement",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=85",
    clip: "both",
    widthPct: 34,
    isFirst: false,
    zIndex: 2,
  },
  {
    id: "housecolors",
    label: "House Colors",
    subtitle: "Identity-Led Colorways",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1400&q=85",
    clip: "left",
    widthPct: 34,
    isFirst: false,
    zIndex: 3,
  },
];

const ROW3: PanelDef[] = [
  {
    id: "blazers",
    label: "Blazers & Ties",
    subtitle: "Tailored Institutional Dress",
    image:
      "https://images.unsplash.com/photo-1617952986600-802f965dcdbc?auto=format&fit=crop&w=1400&q=85",
    clip: "right",
    widthPct: 54,
    isFirst: true,
    zIndex: 1,
  },
  {
    id: "sports",
    label: "Sports Kits",
    subtitle: "Athletic & Team Wear",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=85",
    clip: "both",
    widthPct: 22,
    isFirst: false,
    zIndex: 2,
  },
  {
    id: "winter",
    label: "Winter Wear",
    subtitle: "Fleece, Jackets & Hoodies",
    image:
      "https://images.unsplash.com/photo-1434394354979-a235cd36269d?auto=format&fit=crop&w=1400&q=85",
    clip: "left",
    widthPct: 24,
    isFirst: false,
    zIndex: 3,
  },
];

function buildClipPath(clip: PanelDef["clip"]): string {
  if (clip === "right")
    return `polygon(0 0, 100% 0, calc(100% - ${DIAG}px) 100%, 0 100%)`;
  if (clip === "both")
    return `polygon(${DIAG}px 0, 100% 0, calc(100% - ${DIAG}px) 100%, 0 100%)`;
  return `polygon(${DIAG}px 0, 100% 0, 100% 100%, 0 100%)`;
}

function buildWidth(panel: PanelDef): string {
  return panel.isFirst
    ? `${panel.widthPct}%`
    : `calc(${panel.widthPct}% + ${DIAG}px)`;
}

// Left text-padding avoids the angled cut eating into text
function textPaddingLeft(clip: PanelDef["clip"]): string {
  return clip === "both" || clip === "left" ? `${DIAG + 20}px` : "28px";
}

interface PanelProps {
  panel: PanelDef;
  height: number;
  prominent?: boolean;
}

function Panel({ panel, height, prominent = false }: PanelProps) {
  return (
    <div
      className="group relative flex-shrink-0 overflow-hidden cursor-pointer"
      style={{
        width: buildWidth(panel),
        height: `${height}px`,
        marginLeft: panel.isFirst ? undefined : `-${DIAG}px`,
        clipPath: buildClipPath(panel.clip),
        zIndex: panel.zIndex,
      }}
    >
      {/* Photography */}
      <img
        src={panel.image}
        alt={panel.label}
        className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
      />

      {/* Persistent gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(2,6,23,0.90) 0%, rgba(2,6,23,0.30) 50%, transparent 100%)",
        }}
      />

      {/* Blue hover tint */}
      <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/20 transition-colors duration-500 pointer-events-none" />

      {/* Left diagonal edge glow on hover */}
      {(panel.clip === "both" || panel.clip === "left") && (
        <div
          className="absolute top-0 bottom-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            left: 0,
            width: `${DIAG + 8}px`,
            background:
              "linear-gradient(to right, transparent, rgba(96,165,250,0.22) 85%, transparent 100%)",
          }}
        />
      )}

      {/* Text */}
      <div
        className="absolute bottom-0 left-0 right-0 p-6"
        style={{ paddingLeft: textPaddingLeft(panel.clip) }}
      >
        <p className="text-blue-400/80 text-[10px] font-bold uppercase tracking-[0.22em] mb-1.5 leading-none">
          {panel.subtitle}
        </p>
        <h3
          className={`text-white font-bold leading-tight tracking-tight ${
            prominent
              ? "text-xl sm:text-2xl lg:text-[1.75rem]"
              : "text-sm sm:text-base lg:text-lg"
          }`}
        >
          {panel.label}
        </h3>
      </div>
    </div>
  );
}

interface RowProps {
  panels: PanelDef[];
  height: number;
  prominentIds?: string[];
}

function MosaicRow({ panels, height, prominentIds = [] }: RowProps) {
  return (
    <div className="flex w-full" style={{ height: `${height}px` }}>
      {panels.map((panel) => (
        <Panel
          key={panel.id}
          panel={panel}
          height={height}
          prominent={prominentIds.includes(panel.id)}
        />
      ))}
    </div>
  );
}

const ALL_PANELS = [...ROW1, ...ROW2, ...ROW3];

export default function CustomizationOptions() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="customization"
      className="py-24 bg-slate-950 relative overflow-hidden"
      ref={ref}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-blue-800/8 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-900/12 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-blue-500 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            Tailored to You
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Every Detail,{" "}
              <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">
                Customized
              </span>
            </h2>
            <p className="text-slate-500 text-base max-w-sm leading-relaxed sm:text-right">
              From fabric weight to embroidered crests — every element of your
              uniform is designed to your exact specification.
            </p>
          </div>
        </motion.div>

        {/* ── Desktop mosaic ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="hidden md:flex flex-col gap-[3px] rounded-2xl overflow-hidden"
        >
          <MosaicRow panels={ROW1} height={400} prominentIds={["fabric", "color"]} />
          <MosaicRow panels={ROW2} height={260} />
          <MosaicRow panels={ROW3} height={380} prominentIds={["blazers"]} />
        </motion.div>

        {/* ── Mobile grid ──────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="md:hidden grid grid-cols-2 gap-3"
        >
          {ALL_PANELS.map((panel) => (
            <div
              key={panel.id}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <img
                src={panel.image}
                alt={panel.label}
                className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(2,6,23,0.88) 0%, transparent 60%)",
                }}
              />
              <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/20 transition-colors duration-400" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-blue-400/80 text-[9px] font-bold uppercase tracking-widest mb-0.5">
                  {panel.subtitle}
                </p>
                <h3 className="text-white font-bold text-sm leading-tight">
                  {panel.label}
                </h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
