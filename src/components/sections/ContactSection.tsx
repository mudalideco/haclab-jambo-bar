"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";

const contactMethods = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+256 708 283 828",
    href: "tel:+256708283828",
    action: "Call Now",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+256 708 283 828",
    href: "https://wa.me/256708283828",
    action: "Send Message",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Ggaba Road, Makindye, Kampala",
    href: "https://maps.google.com/?q=Jambo+Bar+and+Restaurant+Ggaba+Road+Makindye+Kampala",
    action: "Get Directions",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-background-alt">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
            Get in Touch
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Contact{" "}
            <span className="text-primary">Us</span>
          </h2>
          <p className="text-foreground-muted mt-4 max-w-2xl mx-auto">
            We&rsquo;d love to hear from you. Reach out for
            reservations, inquiries, or just to say hello.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5">
          {contactMethods.map((method, i) => (
            <motion.a
              key={method.label}
              href={method.href}
              target={method.href.startsWith("http") ? "_blank" : undefined}
              rel={
                method.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="flex flex-col items-center text-center gap-4 p-8 bg-surface/40 border border-border/40 rounded-xl hover:border-primary/30 hover:bg-surface/60 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <method.icon className="text-primary" size={28} />
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1">
                  {method.label}
                </h3>
                <p className="text-foreground text-sm">{method.value}</p>
              </div>
              <span className="text-xs text-primary font-medium group-hover:underline">
                {method.action} &rarr;
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
