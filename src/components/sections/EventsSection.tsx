"use client";

import { motion } from "framer-motion";
import { Calendar, Cake, Briefcase, Music } from "lucide-react";

const events = [
  {
    icon: Cake,
    title: "Birthday Parties",
    desc: "Celebrate with us! Custom cakes, decorations, and a private corner for your group.",
  },
  {
    icon: Briefcase,
    title: "Corporate Events",
    desc: "Team lunches, client dinners, and end-of-year parties in a relaxed setting.",
  },
  {
    icon: Music,
    title: "Live Entertainment",
    desc: "Enjoy live music, DJ nights, and themed evenings throughout the month.",
  },
  {
    icon: Calendar,
    title: "Private Hire",
    desc: "Book the entire space or a section for your special occasion or launch event.",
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

const eventVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function EventsSection() {
  return (
    <section className="section-padding bg-background-alt">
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
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80"
                alt="Birthday celebration at Jambo Bar and Restaurant"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-primary/30 rounded-xl -z-10 hidden md:block" />
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-xl -z-10 hidden md:block" />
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
              Events
            </span>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Host Your Event at{" "}
              <span className="text-primary">Jambo</span>
            </h2>

            <p className="text-foreground-muted leading-relaxed">
              From intimate gatherings to lively celebrations, Jambo Bar
              and Restaurant is the perfect venue. Our team will work
              with you to create a memorable experience for your guests.
            </p>

            <motion.div
              className="flex flex-col gap-3 mt-2"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {events.map((item) => (
                <motion.div
                  key={item.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-surface/30 border border-border/30 cursor-default"
                  variants={eventVariants}
                  whileHover={{ scale: 1.02, x: 4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-foreground-muted mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <a
              href="tel:+256708283828"
              className="inline-flex self-start items-center gap-2 h-12 px-7 bg-primary hover:bg-primary-light text-background font-semibold rounded-full text-sm transition-all duration-300 mt-2"
            >
              Book Your Event
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
