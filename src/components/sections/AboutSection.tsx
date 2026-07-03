"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed, Heart, Clock } from "lucide-react";

const highlights = [
  {
    icon: UtensilsCrossed,
    title: "Authentic Cuisine",
    desc: "Freshly prepared local and international dishes made with passion.",
  },
  {
    icon: Heart,
    title: "Warm Hospitality",
    desc: "&lsquo;Jambo&rsquo; means welcome. We treat every guest like family.",
  },
  {
    icon: Clock,
    title: "Open Daily",
    desc: "Serving from 9:00 AM to 10:00 PM, every day of the week.",
  },
];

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
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80')",
                }}
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-primary/30 rounded-xl -z-10 hidden md:block" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-xl -z-10 hidden md:block" />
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
              Bar and Restaurant is your home away from home. We bring
              together the bold flavours of Uganda with a relaxed,
              welcoming atmosphere that keeps our guests coming back.
            </p>

            <p className="text-foreground-muted leading-relaxed">
              Whether you are here for a hearty meal, a cold drink with
              friends, or a quiet evening out, our team is dedicated to
              making every visit special. From our kitchen to your table
              — every dish tells a story of tradition, quality, and
              care.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-3 gap-4 mt-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="bg-surface/50 rounded-xl p-4 border border-border/50"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * i }}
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
