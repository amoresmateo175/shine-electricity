"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="pt-28 pb-20 bg-[var(--muted)]">
      <div className="container text-center">
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Safe & Reliable Electrical Services for Your Home
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-8 text-gray-600"
        >
          Professional solutions focused on safety, efficiency, and performance.
        </motion.p>

        <motion.a
          href="#contact"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="btn-primary inline-block"
        >
          Request Service
        </motion.a>
      </div>
    </section>
  );
}