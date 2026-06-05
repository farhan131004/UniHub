"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, Package, Users, ThumbsUp } from "lucide-react";

interface StatItem {
  icon: React.ElementType;
  end: number;
  suffix: string;
  label: string;
  color: string;
  bg: string;
}

const stats: StatItem[] = [
  {
    icon: Building2,
    end: 500,
    suffix: "+",
    label: "Institutions Served",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Package,
    end: 50000,
    suffix: "+",
    label: "Uniforms Delivered",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Users,
    end: 20,
    suffix: "+",
    label: "Manufacturing Partners",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: ThumbsUp,
    end: 98,
    suffix: "%",
    label: "Client Satisfaction",
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
];

function AnimatedCounter({
  end,
  suffix,
  inView,
}: {
  end: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(update);
      } else {
        setCount(end);
      }
    };

    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, [end, inView]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-slate-500 text-sm font-medium tracking-widest uppercase">
            Trusted across the nation
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: "circOut" }}
              className="relative group"
            >
              <div className="bg-white border border-slate-100 hover:border-slate-200 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                {/* Icon */}
                <div
                  className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                >
                  <stat.icon size={22} className={stat.color} />
                </div>

                {/* Number */}
                <div className={`text-4xl font-bold ${stat.color} mb-2 tabular-nums`}>
                  <AnimatedCounter
                    end={stat.end}
                    suffix={stat.suffix}
                    inView={inView}
                  />
                </div>

                {/* Label */}
                <p className="text-slate-600 text-sm font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
