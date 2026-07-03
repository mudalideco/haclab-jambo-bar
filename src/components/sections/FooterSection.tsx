"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock, ArrowUp } from "lucide-react";

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t border-border/50">
      {/* Main Footer */}
      <div className="container-narrow px-5 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3
              className="text-2xl font-bold mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <span className="text-primary">Jambo</span>
              <span className="text-foreground/80">
                {" "}
                Bar & Restaurant
              </span>
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-xs">
              Your neighbourhood spot on Ggaba Road for great food, cold
              drinks, and warm company. Jambo — you are always welcome.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Home", href: "#hero" },
                { label: "About", href: "#about" },
                { label: "Menu", href: "#menu" },
                { label: "Gallery", href: "#gallery" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-foreground-muted hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2 text-sm text-foreground-muted">
                <MapPin size={14} className="text-primary mt-0.5 shrink-0" />
                <span>Ggaba Road, Makindye, Kampala</span>
              </li>
              <li>
                <a
                  href="tel:+256708283828"
                  className="flex items-center gap-2 text-sm text-foreground-muted hover:text-primary transition-colors"
                >
                  <Phone size={14} className="text-primary shrink-0" />
                  <span>+256 708 283 828</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-foreground-muted">
                <Clock size={14} className="text-primary mt-0.5 shrink-0" />
                <span>Mon–Sun: 09:00 AM – 10:00 PM</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/30">
        <div className="container-narrow px-5 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground-muted">
            &copy; {new Date().getFullYear()} Jambo Bar and Restaurant.
            All rights reserved.
          </p>

          <p className="text-xs text-foreground-muted">
            Powered by{" "}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              Haclab Co Ltd
            </a>
          </p>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-surface border border-border/50 flex items-center justify-center hover:bg-primary hover:text-background transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
