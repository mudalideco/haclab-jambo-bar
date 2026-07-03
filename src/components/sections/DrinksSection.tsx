"use client";

import { motion } from "framer-motion";
import { GlassWater, Beer, Wine, Martini } from "lucide-react";

const drinks = [
  {
    icon: Beer,
    name: "Ice-Cold Beers",
    desc: "Club, Nile Special, Bell, Tusker & imported brews.",
  },
  {
    icon: Wine,
    name: "Wines & Spirits",
    desc: "Red, white, rosé, and premium spirits from around the world.",
  },
  {
    icon: Martini,
    name: "Cocktails",
    desc: "Signature mixes, mocktails, and classic bar favourites.",
  },
  {
    icon: GlassWater,
    name: "Soft Drinks & Juices",
    desc: "Fresh passion, mango, and tree tomato juices daily.",
  },
];

export default function DrinksSection() {
  return (
    <section className="section-padding bg-background-alt">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              The Bar
            </span>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Raise a Glass at{" "}
              <span className="text-primary">Jambo</span>
            </h2>

            <p className="text-foreground-muted leading-relaxed">
              Our bar is fully stocked with your favourite drinks. From
              ice-cold beers after a long day to expertly mixed
              cocktails for a night out — we have it all.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {drinks.map((item, i) => (
                <motion.div
                  key={item.name}
                  className="flex items-start gap-3 p-4 rounded-xl bg-surface/40 border border-border/40"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.08 * i }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{item.name}</h3>
                    <p className="text-xs text-foreground-muted mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80')",
                }}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-primary/30 rounded-xl -z-10 hidden md:block" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-xl -z-10 hidden md:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
