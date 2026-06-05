"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  Stethoscope,
  UtensilsCrossed,
  ArrowRight,
  Tag,
} from "lucide-react";

interface CatalogueItem {
  id: string;
  category: string;
  title: string;
  description: string;
  tag: string;
  gradient: string;
  icon: React.ElementType;
  iconBg: string;
  moq: string;
}

const tabs = [
  { id: "all", label: "All" },
  { id: "school", label: "School", icon: GraduationCap },
  { id: "college", label: "College", icon: BookOpen },
  { id: "corporate", label: "Corporate", icon: Briefcase },
  { id: "healthcare", label: "Healthcare", icon: Stethoscope },
  { id: "hospitality", label: "Hospitality", icon: UtensilsCrossed },
];

const items: CatalogueItem[] = [
  {
    id: "1",
    category: "school",
    title: "Classic School Set",
    description: "Boys' uniform with formal shirt, trousers, belt, and tie. Available in 15 house color combinations.",
    tag: "Best Seller",
    gradient: "from-blue-400/20 to-blue-600/20",
    icon: GraduationCap,
    iconBg: "bg-blue-600",
    moq: "Min. 50 sets",
  },
  {
    id: "2",
    category: "school",
    title: "Girls' School Uniform",
    description: "Formal shirt, pinafore or skirt, with optional blazer. Multiple collar and pleat styles available.",
    tag: "Popular",
    gradient: "from-indigo-400/20 to-indigo-600/20",
    icon: GraduationCap,
    iconBg: "bg-indigo-600",
    moq: "Min. 50 sets",
  },
  {
    id: "3",
    category: "school",
    title: "Sports House Kit",
    description: "PE uniform set with dry-fit fabric — T-shirt, shorts, and track pants in house colors.",
    tag: "New",
    gradient: "from-sky-400/20 to-sky-600/20",
    icon: GraduationCap,
    iconBg: "bg-sky-600",
    moq: "Min. 30 sets",
  },
  {
    id: "4",
    category: "college",
    title: "College Formals Set",
    description: "Blazer, formal shirt, and trousers for degree and post-graduate institutions. ID-badge holder included.",
    tag: "",
    gradient: "from-violet-400/20 to-violet-600/20",
    icon: BookOpen,
    iconBg: "bg-violet-600",
    moq: "Min. 100 sets",
  },
  {
    id: "5",
    category: "college",
    title: "Lab Coat & Scrubs",
    description: "Long and short-lab coats for science and pharmacy departments. Name embroidery optional.",
    tag: "Popular",
    gradient: "from-purple-400/20 to-purple-600/20",
    icon: BookOpen,
    iconBg: "bg-purple-600",
    moq: "Min. 25 sets",
  },
  {
    id: "6",
    category: "corporate",
    title: "Executive Business Set",
    description: "Premium formal uniform for c-suite and management. Tailored fit with signature fabric quality.",
    tag: "Premium",
    gradient: "from-slate-400/20 to-slate-600/20",
    icon: Briefcase,
    iconBg: "bg-slate-700",
    moq: "Min. 20 sets",
  },
  {
    id: "7",
    category: "corporate",
    title: "Front Desk Uniform",
    description: "Smart, professional attire for receptionists and front-of-house staff with logo embroidery.",
    tag: "",
    gradient: "from-gray-400/20 to-gray-600/20",
    icon: Briefcase,
    iconBg: "bg-gray-600",
    moq: "Min. 15 sets",
  },
  {
    id: "8",
    category: "healthcare",
    title: "Medical Scrubs Set",
    description: "Comfortable, anti-microbial scrubs for doctors and nursing staff. Multiple color-code options.",
    tag: "Best Seller",
    gradient: "from-emerald-400/20 to-emerald-600/20",
    icon: Stethoscope,
    iconBg: "bg-emerald-600",
    moq: "Min. 30 sets",
  },
  {
    id: "9",
    category: "healthcare",
    title: "Hospital Admin Attire",
    description: "Professional formal wear for hospital administrative, accounts, and reception departments.",
    tag: "",
    gradient: "from-teal-400/20 to-teal-600/20",
    icon: Stethoscope,
    iconBg: "bg-teal-600",
    moq: "Min. 20 sets",
  },
  {
    id: "10",
    category: "hospitality",
    title: "Hotel Front Desk Set",
    description: "Elegant uniforms for hotel check-in staff — blazer, shirt, and trousers in brand colors.",
    tag: "Popular",
    gradient: "from-amber-400/20 to-amber-600/20",
    icon: UtensilsCrossed,
    iconBg: "bg-amber-600",
    moq: "Min. 20 sets",
  },
  {
    id: "11",
    category: "hospitality",
    title: "Chef & Kitchen Wear",
    description: "Professional chef coats, aprons, and kitchen caps. Stain-resistant, heat-tolerant fabric.",
    tag: "",
    gradient: "from-orange-400/20 to-orange-600/20",
    icon: UtensilsCrossed,
    iconBg: "bg-orange-600",
    moq: "Min. 15 sets",
  },
  {
    id: "12",
    category: "hospitality",
    title: "Restaurant Staff Uniform",
    description: "Waiter and service staff attire with brand-color accents and practical pocket design.",
    tag: "New",
    gradient: "from-yellow-400/20 to-yellow-600/20",
    icon: UtensilsCrossed,
    iconBg: "bg-yellow-600",
    moq: "Min. 15 sets",
  },
];

export default function CatalogueShowcase() {
  const [activeTab, setActiveTab] = useState("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeTab === "all" ? items : items.filter((i) => i.category === activeTab);

  return (
    <section id="catalogue" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-600 text-xs font-semibold uppercase tracking-wider mb-4">
            Catalogue
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-5">
            Browse Our{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Collection
            </span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Explore our most popular uniform programs. Each design is fully
            customizable to your institution's brand.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.icon && <tab.icon size={14} />}
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, ease: "circOut" }}
                whileHover={{ y: -4 }}
                className="group bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300"
              >
                {/* Card top */}
                <div
                  className={`h-28 bg-gradient-to-br ${item.gradient} relative flex items-center justify-center`}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${item.iconBg} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <item.icon size={26} className="text-white" />
                  </div>
                  {item.tag && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 bg-white rounded-full shadow-sm">
                      <Tag size={10} className="text-amber-500" />
                      <span className="text-[10px] font-bold text-amber-700">
                        {item.tag}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card body */}
                <div className="p-5">
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-medium">
                      {item.moq}
                    </span>
                    <button className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-xs font-semibold group/btn">
                      View Details
                      <ArrowRight
                        size={12}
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
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy hover:bg-slate-800 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
          >
            Request Full Catalogue
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
