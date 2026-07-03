"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";

export default function ReservationsSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="Jambo Bar and Restaurant elegant dining table setting"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/95" />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      <div className="relative z-10 container-narrow px-5">
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
            Book Your Table
          </span>

          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ready for an Unforgettable{" "}
            <span className="text-primary">Experience</span>?
          </h2>

          <p className="text-foreground-muted text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Reserve your table at Jambo Bar and Restaurant. Whether
            it&rsquo;s a romantic dinner, family gathering, or night out
            with friends — we can&rsquo;t wait to serve you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+256708283828"
              className="inline-flex items-center gap-3 h-14 px-8 bg-primary hover:bg-primary-light text-background font-semibold rounded-full text-base transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/35 hover:scale-105 active:scale-95"
            >
              <Phone size={18} />
              <span>Call to Book</span>
              <ArrowRight size={16} />
            </a>

            <a
              href="https://wa.me/256708283828"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 h-14 px-8 border border-foreground/20 hover:border-primary/50 text-foreground/80 hover:text-primary font-medium rounded-full text-base transition-all duration-300"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <p className="text-foreground-muted text-xs mt-6">
            Walk-ins always welcome &bull; Groups of 6+ please call ahead
          </p>
        </motion.div>
      </div>
    </section>
  );
}
