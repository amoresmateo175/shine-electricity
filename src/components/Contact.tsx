"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-[var(--primary)] text-white">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        className="container text-center"
      >
        <h2 className="text-3xl font-bold mb-4">
          Need Electrical Service?
        </h2>

        <p className="mb-6">
          Fast, safe, and professional solutions.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="btn-primary"
        >
          Request Service
        </motion.button>
      </motion.div>
    </section>
  );
}