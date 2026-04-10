"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export default function Services() {
  const services = [
    "Outlet & Switch Installation",
    "Lighting Installation",
    "Electrical Repairs",
    "Panel Upgrades",
    "Safety Inspections",
    "EV Chargers",
  ];

  return (
    <section id="services" className="py-20 bg-[var(--muted)]">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Services
        </h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {services.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              {s}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}