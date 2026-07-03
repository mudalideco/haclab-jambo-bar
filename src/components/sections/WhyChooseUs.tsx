"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  Wallet,
  Users,
  ThumbsUp,
  ChefHat,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Quality Guaranteed",
    desc: "Fresh ingredients, authentic recipes, and consistent taste every time.",
  },
  {
    icon: Clock,
    title: "Convenient Hours",
    desc: "Open daily from 9 AM to 10 PM — breakfast, lunch, and dinner.",
  },
  {
    icon: Wallet,
    title: "Affordable Prices",
    desc: "Great value for money without compromising on quality or portions.",
  },
  {
    icon: Users,
    title: "Friendly Service",
    desc: "Our team treats you like family from the moment you walk in.",
  },
  {
    icon: ThumbsUp,
    title: "Clean & Safe",
    desc: "High standards of hygiene and a safe environment for all guests.",
  },
  {
    icon: ChefHat,
    title: "Skilled Chefs",
    desc: "Experienced chefs who bring passion and creativity to every plate.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
            Why Jambo
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Why Choose{" "}
            <span className="text-primary">Us</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              className="bg-surface/30 border border-border/40 rounded-xl p-6 hover:border-primary/20 hover:bg-surface/50 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold text-base mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-foreground-muted leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
