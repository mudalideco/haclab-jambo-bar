"use client";

import { motion } from "framer-motion";
import { Music, Users, Sparkles } from "lucide-react";

const features = [
  {
    icon: Music,
    title: "Live Atmosphere",
    desc: "Great music sets the tone. Enjoy curated playlists and live entertainment on select evenings.",
  },
  {
    icon: Users,
    title: "Family & Friends",
    desc: "Spacious indoor and outdoor seating perfect for gatherings, celebrations, or a quiet dinner.",
  },
  {
    icon: Sparkles,
    title: "Evening Vibe",
    desc: "As the sun sets, Jambo transforms with warm ambient lighting and a lively bar scene.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const featureVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function AmbianceSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            className="order-2 md:order-1 flex flex-col gap-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              The Experience
            </span>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              More Than Just a{" "}
              <span className="text-primary">Meal</span>
            </h2>

            <p className="text-foreground-muted leading-relaxed text-base md:text-lg">
              Step into Jambo and feel the difference. Our space is
              designed for connection — whether you&rsquo;re sharing
              stories over drinks, enjoying a family dinner, or
              celebrating a special occasion.
            </p>

            <motion.div
              className="flex flex-col gap-4 mt-2"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {features.map((item) => (
                <motion.div
                  key={item.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-surface/30 border border-border/30 cursor-default"
                  variants={featureVariants}
                  whileHover={{ scale: 1.02, x: 4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-foreground-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="order-1 md:order-2 relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80"
                alt="Jambo Bar and Restaurant warm evening ambiance with ambient lighting"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-primary/30 rounded-xl -z-10 hidden md:block" />
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-xl -z-10 hidden md:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
