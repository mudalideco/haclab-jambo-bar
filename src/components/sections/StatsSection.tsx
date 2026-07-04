"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useState, useRef, useEffect } from "react";

const stats = [
  { value: 5, suffix: "+", label: "Years Serving" },
  { value: 50, suffix: "+", label: "Menu Items" },
  { value: 1000, suffix: "+", label: "Happy Customers" },
  { value: 4.8, suffix: "", label: "Google Rating", decimal: true, prefix: "★ " },
];

function useOnScreen(ref: React.RefObject<HTMLElement | null>, rootMargin = "0px") {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);
  return isVisible;
}

function StatCard({
  value,
  suffix,
  label,
  decimal,
  prefix,
}: {
  value: number;
  suffix: string;
  label: string;
  decimal?: boolean;
  prefix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, "-50px");

  return (
    <motion.div
      ref={ref}
      className="text-center p-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -4 }}
    >
      <div className="text-3xl md:text-5xl font-bold text-primary mb-2 font-[var(--font-heading)]">
        {isVisible && (
          <CountUp
            end={value}
            duration={2.5}
            decimals={decimal ? 1 : 0}
            suffix={suffix}
            prefix={prefix || ""}
          />
        )}
        {!isVisible && (
          <span className="opacity-0">0</span>
        )}
      </div>
      <p className="text-foreground-muted text-sm uppercase tracking-wider">
        {label}
      </p>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16 md:py-20 bg-background border-y border-border/50">
      <div className="container-narrow px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
