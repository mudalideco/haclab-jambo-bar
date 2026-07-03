"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Calendar } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="location" className="section-padding bg-background">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
            Visit Us
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Find{" "}
            <span className="text-primary">Jambo</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Info Cards */}
          <div className="flex flex-col gap-5">
            {[
              {
                icon: MapPin,
                title: "Address",
                desc: "Ggaba Road, Makindye, Kampala, Uganda",
                detail: "Opposite the Total Energies Station",
              },
              {
                icon: Clock,
                title: "Opening Hours",
                desc: "Monday – Sunday",
                detail: "09:00 AM – 10:00 PM",
              },
              {
                icon: Phone,
                title: "Phone",
                desc: "+256 708 283 828",
                detail: "Call for reservations & inquiries",
              },
              {
                icon: Calendar,
                title: "Reservations",
                desc: "Walk-ins welcome",
                detail: "Bookings recommended for groups of 6+",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="flex items-start gap-4 p-5 rounded-xl bg-surface/40 border border-border/40 hover:border-primary/20 transition-all duration-300"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.08 * i }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="text-primary" size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="text-foreground text-sm">{item.desc}</p>
                  <p className="text-foreground-muted text-xs mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Directions CTA */}
            <motion.a
              href="https://maps.google.com/?q=Jambo+Bar+and+Restaurant+Ggaba+Road+Makindye+Kampala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-primary hover:bg-primary-light text-background font-semibold rounded-full text-sm transition-all duration-300 mt-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <MapPin size={16} />
              <span>Get Directions on Google Maps</span>
            </motion.a>
          </div>

          {/* Map */}
          <motion.div
            className="rounded-2xl overflow-hidden border border-border/50 min-h-[400px]"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7528!2d32.585!3d-0.307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sGgaba%20Road%2C%20Makindye%2C%20Kampala!5e0!3m2!1sen!2sug!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Jambo Bar and Restaurant Location"
              className="w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
