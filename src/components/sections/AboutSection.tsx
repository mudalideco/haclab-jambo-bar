"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed, Heart, Clock, MapPin } from "lucide-react";

const highlights = [
  {
    icon: UtensilsCrossed,
    title: "Authentic Cuisine",
    desc: "Freshly prepared local and international dishes made with passion.",
  },
  {
    icon: Heart,
    title: "Warm Hospitality",
    desc: "'Jambo' means welcome. We treat every guest like family.",
  },
  {
    icon: Clock,
    title: "Open Daily",
    desc: "Serving from 9:00 AM to 10:00 PM, every day of the week.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-background-alt">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80"
                alt="Jambo Bar and Restaurant exterior entrance on Ggaba Road, Makindye"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-primary/30 rounded-xl -z-10 hidden md:block" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-xl -z-10 hidden md:block" />

            {/* Floating badge */}
            <motion.div
              className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm text-foreground px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-xs font-medium border border-border/50"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
            >
              <MapPin size={12} className="text-primary" />
              <span>Opposite Total Energies Station</span>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Our Story
            </span>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Welcome to{" "}
              <span className="text-primary">Jambo</span> — Where
              Flavours Meet
            </h2>

            <p className="text-foreground-muted leading-relaxed text-base md:text-lg">
              Nestled along Ggaba Road in the heart of Makindye, Jambo
              Bar and Restaurant is your home away from home. Founded by
              <span className="text-foreground font-medium"> John Wasswa</span>,
              our family-owned spot brings together the bold flavours of
              Uganda with a relaxed, welcoming atmosphere that keeps our
              guests coming back.
            </p>

            <p className="text-foreground-muted leading-relaxed">
              John opened Jambo in 2020 with a simple vision — to create
              a place where neighbours become friends and every meal
              feels like a celebration. Whether you are here for a
              hearty meal, a cold drink with friends, or a quiet evening
              out, our team is dedicated to making every visit special.
            </p>

            {/* Highlights with stagger + hover */}
            <motion.div
              className="grid sm:grid-cols-3 gap-4 mt-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {highlights.map((item) => (
                <motion.div
                  key={item.title}
                  className="bg-surface/50 rounded-xl p-4 border border-border/50 cursor-default"
                  variants={cardVariants}
                  whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <item.icon className="text-primary mb-2" size={20} />
                  <h3 className="text-sm font-semibold mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-foreground-muted">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
