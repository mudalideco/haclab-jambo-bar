"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const dishes = [
  {
    name: "Nyama Choma Platter",
    desc: "Slow-grilled tilapia with ugali, kachumbari, and sautéed greens.",
    price: "UGX 35,000",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
    popular: true,
  },
  {
    name: "Rolex Special",
    desc: "Our signature Ugandan-style rolled chapati with eggs, veggies, and spiced meat.",
    price: "UGX 12,000",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    popular: false,
  },
  {
    name: "Grilled Tilapia",
    desc: "Fresh Lake Victoria tilapia, marinated and grilled to perfection.",
    price: "UGX 28,000",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80",
    popular: true,
  },
  {
    name: "Mixed Grill Basket",
    desc: "A feast of grilled chicken, beef skewers, sausages, and plantains.",
    price: "UGX 45,000",
    image:
      "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=600&q=80",
    popular: false,
  },
];

export default function SignatureDishes() {
  return (
    <section className="section-padding bg-background-alt">
      <div className="container-narrow">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
            Our Menu
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Signature{" "}
            <span className="text-primary">Dishes</span>
          </h2>
          <p className="text-foreground-muted mt-4 max-w-2xl mx-auto">
            Handpicked favourites that our guests love. Every dish is
            prepared with fresh ingredients and authentic recipes.
          </p>
        </motion.div>

        {/* Dishes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              className="group relative bg-surface rounded-xl overflow-hidden border border-border/40 hover:border-primary/30 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url('${dish.image}')` }}
                />
              </div>

              {/* Popular Badge */}
              {dish.popular && (
                <div className="absolute top-3 right-3 bg-accent text-white text-xs px-3 py-1 rounded-full flex items-center gap-1 font-medium">
                  <Star size={10} fill="currentColor" />
                  Popular
                </div>
              )}

              {/* Content */}
              <div className="p-5">
                <h3 className="font-semibold text-base mb-1 group-hover:text-primary transition-colors">
                  {dish.name}
                </h3>
                <p className="text-xs text-foreground-muted leading-relaxed mb-3">
                  {dish.desc}
                </p>
                <span className="text-primary font-bold text-sm">
                  {dish.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
