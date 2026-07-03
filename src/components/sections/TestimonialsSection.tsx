"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah K.",
    role: "Regular Guest",
    text: "Jambo is my go-to spot on Ggaba Road. The grilled tilapia is unmatched and the staff always make me feel welcome. Highly recommend!",
    rating: 5,
  },
  {
    name: "James Mutebi",
    role: "Local Foodie",
    text: "Best Rolex in Makindye! Great atmosphere for watching football with friends, and the drinks are always cold. A true neighbourhood gem.",
    rating: 5,
  },
  {
    name: "Amina N.",
    role: "Event Host",
    text: "We hosted my birthday dinner at Jambo and it was perfect. The team went above and beyond. Delicious food and a beautiful setting.",
    rating: 5,
  },
  {
    name: "Peter O.",
    role: "Business Traveller",
    text: "Stumbled upon Jambo during my stay in Kampala. The warm hospitality and authentic Ugandan cuisine kept me coming back every evening.",
    rating: 4,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-background-alt">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
            Testimonials
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            What Our Guests{" "}
            <span className="text-primary">Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="bg-surface/40 border border-border/40 rounded-xl p-6 md:p-8 relative cursor-default"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              <Quote
                className="absolute top-4 right-4 text-primary/10"
                size={40}
              />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={14}
                    className={
                      s < t.rating
                        ? "text-primary fill-primary"
                        : "text-border"
                    }
                  />
                ))}
              </div>
              <p className="text-foreground-muted leading-relaxed text-sm md:text-base mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-foreground-muted">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
