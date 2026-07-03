"use client";

import { motion } from "framer-motion";
import { Beef, Coffee, GlassWater, Pizza, Soup, ChefHat } from "lucide-react";

const categories = [
  { icon: Beef, label: "Grills & BBQ", count: "12 items" },
  { icon: Soup, label: "Soups & Starters", count: "8 items" },
  { icon: Pizza, label: "Main Courses", count: "15 items" },
  { icon: Coffee, label: "Snacks & Rolls", count: "10 items" },
  { icon: GlassWater, label: "Fresh Juices", count: "6 items" },
  { icon: ChefHat, label: "Chef&rsquo;s Specials", count: "7 items" },
];

const staggerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.05 * i },
  }),
};

export default function MenuPreview() {
  return (
    <section id="menu" className="section-padding bg-background">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
            Explore
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Our Full{" "}
            <span className="text-primary">Menu</span>
          </h2>
          <p className="text-foreground-muted mt-4 max-w-2xl mx-auto">
            From hearty Ugandan classics to international favourites
            &mdash; there&rsquo;s something for every craving.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              className="flex flex-col items-center text-center gap-3 p-6 bg-surface/40 border border-border/40 rounded-xl cursor-pointer group"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 250, damping: 15 }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <cat.icon className="text-primary" size={26} />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{cat.label}</h3>
                <p className="text-xs text-foreground-muted mt-0.5">
                  {cat.count}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <a
            href="tel:+256708283828"
            className="inline-flex items-center gap-2 h-12 px-7 bg-primary hover:bg-primary-light text-background font-semibold rounded-full text-sm transition-all duration-300"
          >
            Ask About Today&rsquo;s Specials
          </a>
        </motion.div>
      </div>
    </section>
  );
}
