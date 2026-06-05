"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CatalogueItem {
  id: string;
  category: string;
  title: string;
  description: string;
  tag: string;
  moq: string;
  index: string;
}

const tabs = [
  { id: "all", label: "All" },
  { id: "school", label: "School" },
  { id: "college", label: "College" },
  { id: "corporate", label: "Corporate" },
  { id: "healthcare", label: "Healthcare" },
  { id: "hospitality", label: "Hospitality" },
];

const items: CatalogueItem[] = [
  {
    id: "1",
    category: "school",
    title: "Classic School Set",
    description: "Boys' uniform with formal shirt, trousers, belt, and tie. Available in 15 house color combinations.",
    tag: "Best Seller",
    moq: "Min. 50 sets",
    index: "01",
  },
  {
    id: "2",
    category: "school",
    title: "Girls' School Uniform",
    description: "Formal shirt, pinafore or skirt, with optional blazer. Multiple collar and pleat styles available.",
    tag: "Popular",
    moq: "Min. 50 sets",
    index: "02",
  },
  {
    id: "3",
    category: "school",
    title: "Sports House Kit",
    description: "PE uniform set with dry-fit fabric — T-shirt, shorts, and track pants in house colors.",
    tag: "New",
    moq: "Min. 30 sets",
    index: "03",
  },
  {
    id: "4",
    category: "college",
    title: "College Formals Set",
    description: "Blazer, formal shirt, and trousers for degree and post-graduate institutions. ID-badge holder included.",
    tag: "",
    moq: "Min. 100 sets",
    index: "04",
  },
  {
    id: "5",
    category: "college",
    title: "Lab Coat & Scrubs",
    description: "Long and short-lab coats for science and pharmacy departments. Name embroidery optional.",
    tag: "Popular",
    moq: "Min. 25 sets",
    index: "05",
  },
  {
    id: "6",
    category: "corporate",
    title: "Executive Business Set",
    description: "Premium formal uniform for c-suite and management. Tailored fit with signature fabric quality.",
    tag: "Premium",
    moq: "Min. 20 sets",
    index: "06",
  },
  {
    id: "7",
    category: "corporate",
    title: "Front Desk Uniform",
    description: "Smart, professional attire for receptionists and front-of-house staff with logo embroidery.",
    tag: "",
    moq: "Min. 15 sets",
    index: "07",
  },
  {
    id: "8",
    category: "healthcare",
    title: "Medical Scrubs Set",
    description: "Comfortable, anti-microbial scrubs for doctors and nursing staff. Multiple color-code options.",
    tag: "Best Seller",
    moq: "Min. 30 sets",
    index: "08",
  },
  {
    id: "9",
    category: "healthcare",
    title: "Hospital Admin Attire",
    description: "Professional formal wear for hospital administrative, accounts, and reception departments.",
    tag: "",
    moq: "Min. 20 sets",
    index: "09",
  },
  {
    id: "10",
    category: "hospitality",
    title: "Hotel Front Desk Set",
    description: "Elegant uniforms for hotel check-in staff — blazer, shirt, and trousers in brand colors.",
    tag: "Popular",
    moq: "Min. 20 sets",
    index: "10",
  },
  {
    id: "11",
    category: "hospitality",
    title: "Chef & Kitchen Wear",
    description: "Professional chef coats, aprons, and kitchen caps. Stain-resistant, heat-tolerant fabric.",
    tag: "",
    moq: "Min. 15 sets",
    index: "11",
  },
  {
    id: "12",
    category: "hospitality",
    title: "Restaurant Staff Uniform",
    description: "Waiter and service staff attire with brand-color accents and practical pocket design.",
    tag: "New",
    moq: "Min. 15 sets",
    index: "12",
  },
];

export default function CatalogueShowcase() {
  const [activeTab, setActiveTab] = useState("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeTab === "all" ? items : items.filter((i) => i.category === activeTab);

  return (
    <section id="catalogue" className="py-24 bg-[#ECE7E0]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.24em] mb-4">
            Catalogue
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-5">
            Browse Our{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Collection
            </span>
          </h2>
          <p className="text-[#5C5650] text-lg max-w-2xl mx-auto">
            Explore our most popular uniform programs. Each design is fully
            customizable to your institution's brand.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.18, duration: 0.45 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-navy text-white shadow-md shadow-navy/20"
                  : "bg-[#E5E0D8] text-[#5C5650] hover:bg-[#DDD8D0] border border-[#D5D0C9]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.28, ease: "circOut" }}
                whileHover={{ y: -4 }}
                className="group bg-parchment border border-[#D5D0C9] rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-[#C4BFB8]/50 transition-all duration-300 relative"
              >
                {/* Card top — uniform warm band with index number */}
                <div className="h-20 bg-[#E5E0D8] relative flex items-center justify-between px-5 border-b border-[#D5D0C9]">
                  <span className="text-[40px] font-black text-[#1C2B4A]/8 leading-none select-none tabular-nums">
                    {item.index}
                  </span>
                  {item.tag && (
                    <div className="px-2.5 py-1 bg-[#1C2B4A] rounded-lg">
                      <span className="text-[10px] font-bold text-white/80 uppercase tracking-wide">
                        {item.tag}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card body */}
                <div className="p-5">
                  <h3 className="font-bold text-[#1C2B4A] text-[14px] mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[#6B6460] text-xs leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-[#D5D0C9]">
                    <span className="text-[11px] text-[#B8B0A8] font-medium tabular-nums">
                      {item.moq}
                    </span>
                    <button className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-xs font-semibold group/btn">
                      View Details
                      <ArrowRight
                        size={11}
                        className="group-hover/btn:translate-x-0.5 transition-transform"
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy hover:bg-[#152240] text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
          >
            Request Full Catalogue
            <ArrowRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
