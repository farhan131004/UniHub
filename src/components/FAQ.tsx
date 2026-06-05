"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is the minimum order quantity (MOQ)?",
    answer:
      "Our minimum order quantity varies by product type. For standard uniform sets (shirts, trousers, blazers), the MOQ is 50 pieces per design. For specialized items like sports kits or lab coats, the MOQ starts at 25 pieces. We can discuss smaller pilot orders for new institutions — reach out to discuss your specific requirements.",
  },
  {
    question: "What are the typical delivery timelines?",
    answer:
      "Standard orders are typically fulfilled in 3–5 weeks from design approval and advance payment. Large bulk orders (1,000+ pieces) may require 6–8 weeks. We offer expedited production for urgent requirements. Your dedicated account manager will provide a firm delivery date after reviewing your order specifications.",
  },
  {
    question: "What custom branding options are available?",
    answer:
      "We offer a full range of branding solutions: embroidered school/institutional crests and logos, woven labels with your institution's name, custom button designs, monogramming, screen printing for sports jerseys, heat-transfer printing, and woven badge patches. We match Pantone colors precisely for brand consistency.",
  },
  {
    question: "Can we request samples before placing a bulk order?",
    answer:
      "Yes — we strongly recommend ordering samples before committing to bulk production. Sample sets (1–3 pieces in specified sizes) are available within 7–10 working days. Sample costs are adjusted against your bulk order invoice. This ensures you're completely satisfied with fabric quality, fit, and branding before we scale.",
  },
  {
    question: "What fabric choices are available?",
    answer:
      "We work with 30+ fabric options across various categories: 100% cotton and cotton-poly blends for school/corporate wear; anti-microbial and moisture-wicking fabrics for healthcare; heavy-duty canvas and flame-resistant materials for industrial workwear; dry-fit polyester for sports uniforms; premium wool-blends and stretch fabrics for formal and hospitality wear. All fabrics are certified and sourced from reputable mills.",
  },
  {
    question: "How is pricing determined?",
    answer:
      "Pricing depends on fabric choice, design complexity, quantity, branding requirements, and delivery timelines. We provide detailed transparent quotes with no hidden costs. Volume discounts apply at 500, 1,000, and 5,000+ unit thresholds. Contact us with your requirements and we'll share a customized quote within 24 business hours.",
  },
];

function FAQRow({
  item,
  index,
  inView,
}: {
  item: FAQItem;
  index: number;
  inView: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.45, ease: "circOut" }}
      className={`border rounded-xl overflow-hidden transition-all duration-200 ${
        isOpen
          ? "border-[#C8C3BB] bg-[#EDE9E3]"
          : "border-[#D5D0C9] bg-parchment hover:border-[#C8C3BB]"
      }`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span
          className={`font-semibold text-sm sm:text-[15px] transition-colors duration-150 ${
            isOpen ? "text-blue-700" : "text-[#1C2B4A]"
          }`}
        >
          {item.question}
        </span>
        <span
          className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-150 ${
            isOpen
              ? "bg-blue-600 text-white"
              : "bg-[#E5E0D8] text-[#5C5650]"
          }`}
        >
          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "circOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 border-t border-[#D5D0C9]">
              <p className="text-[#6B6460] text-sm leading-7 pt-4">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" className="py-24 bg-parchment" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.24em] mb-4">
            FAQ
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-5">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-[#5C5650] text-lg">
            Everything you need to know about working with UniHub.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-2.5">
          {faqs.map((faq, i) => (
            <FAQRow key={i} item={faq} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="text-center text-[#5C5650] text-sm mt-10"
        >
          Still have questions?{" "}
          <a
            href="#contact"
            className="text-blue-600 font-semibold hover:text-blue-700 underline underline-offset-2"
          >
            Talk to our team
          </a>
        </motion.p>
      </div>
    </section>
  );
}
