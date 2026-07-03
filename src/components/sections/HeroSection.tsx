"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Phone, MapPin } from "lucide-react";

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0"
        style={{ y: backgroundY }}
      >
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80"
          alt="Jambo Bar and Restaurant interior — warm dining atmosphere"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
      </motion.div>

      {/* Decorative grain */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Parallax Content */}
      <motion.div
        className="relative z-10 container-narrow px-5 text-center"
        style={{ y: contentY, opacity }}
      >
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            className="inline-block text-primary text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-4"
            variants={childVariants}
          >
            Welcome to
          </motion.span>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
            variants={childVariants}
          >
            <span className="text-primary">Jambo</span>
            <br />
            <span className="text-foreground">Bar & Restaurant</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto mb-8 leading-relaxed"
            variants={childVariants}
          >
            Where great food meets unforgettable moments. Experience the
            finest local cuisine, ice-cold drinks, and the warmest
            atmosphere on Ggaba Road, Makindye.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={childVariants}
          >
            <a
              href="tel:+256708283828"
              className="inline-flex items-center gap-3 h-14 px-8 bg-primary hover:bg-primary-light text-background font-semibold rounded-full text-base transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 active:scale-95"
            >
              <Phone size={18} />
              <span>Make a Reservation</span>
            </a>

            <a
              href="#location"
              className="inline-flex items-center gap-3 h-14 px-8 border border-foreground/20 hover:border-primary/50 text-foreground/80 hover:text-primary font-medium rounded-full text-base transition-all duration-300"
            >
              <MapPin size={18} />
              <span>Find Us</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-foreground/20 rounded-full flex justify-center pt-2"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-1 h-2 bg-primary/60 rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
