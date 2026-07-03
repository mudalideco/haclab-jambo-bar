"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: 12, suffix: "+", label: "Years Serving" },
  { value: 150, suffix: "+", label: "Menu Items" },
  { value: 50000, suffix: "+", label: "Happy Customers" },
  { value: 4.8, suffix: "", label: "Google Rating", decimal: true },
];

function StatCard({
  value,
  suffix,
  label,
  decimal,
}: {
  value: number;
  suffix: string;
  label: string;
  decimal?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="text-center p-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-3xl md:text-5xl font-bold text-primary mb-2 font-[var(--font-heading)]">
        {isInView && (
          <CountUp
            end={value}
            duration={2.5}
            decimals={decimal ? 1 : 0}
            suffix={suffix}
          />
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
