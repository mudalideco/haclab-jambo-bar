"use client";

import { motion } from "framer-motion";
import { ChefHat, Quote } from "lucide-react";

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

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function MeetTheChefSection() {
  return (
    <section className="section-padding bg-background-alt">
      <div className="container-narrow">
        <motion.div
          className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Image side — split-screen layout */}
          <motion.div
            className="relative order-2 md:order-1"
            variants={itemVariants}
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                alt="Chef David Kyeyune — Head Chef at Jambo Bar and Restaurant"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-primary/30 rounded-xl -z-10 hidden md:block" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-xl -z-10 hidden md:block" />

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-2 -left-2 md:bottom-4 md:-left-6 bg-primary text-background px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-semibold"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
            >
              <ChefHat size={16} />
              <span>15+ Years Experience</span>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            className="order-1 md:order-2 flex flex-col gap-6"
            variants={itemVariants}
          >
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Meet the Chef
            </span>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Chef{" "}
              <span className="text-primary">David Kyeyune</span>
            </h2>

            <div className="relative pl-6 border-l-2 border-primary/40">
              <Quote
                className="absolute -top-1 -left-2 text-primary/20"
                size={24}
              />
              <p className="text-foreground-muted leading-relaxed italic">
                &ldquo;Cooking is my soul&rsquo;s language. Every dish I
                create carries the flavours of my grandmother&rsquo;s
                kitchen in Jinja — passed down, perfected, and served
                with pride.&rdquo;
              </p>
            </div>

            <p className="text-foreground-muted leading-relaxed">
              Chef David brings over 15 years of culinary experience to
              Jambo Bar and Restaurant. After training at Kampala&rsquo;s
              finest kitchens and travelling across East Africa to study
              regional cuisines, he returned to Makindye with a mission:
              to create a place where every meal feels like Sunday
              lunch at home.
            </p>

            <p className="text-foreground-muted leading-relaxed">
              From the slow-grilled nyama chona to the perfect Rolex
              roll, Chef David personally oversees every dish that
              leaves the kitchen. His philosophy is simple — fresh
              ingredients, bold flavours, and a plate that tells a
              story.
            </p>

            {/* Signature style note */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-surface/40 border border-border/40 mt-2">
              <ChefHat className="text-primary shrink-0" size={20} />
              <p className="text-sm text-foreground-muted">
                <span className="text-foreground font-semibold">
                  Chef&rsquo;s Tip:
                </span>{" "}
                &ldquo;Try our grilled tilapia with a side of
                kachumbari — it&rsquo;s the taste of Lake Victoria at
                sunset.&rdquo;
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
