"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="container grid md:grid-cols-2 gap-10">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Why Electrical Services Matter
          </h2>
          <p className="text-gray-600 mb-4">
            Electrical systems ensure safety, efficiency, and daily functionality.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-[var(--muted)] rounded-2xl p-6"
        >
          <ul className="space-y-3">
            <li>✔ Improved safety</li>
            <li>✔ Energy efficiency</li>
            <li>✔ Increased home value</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}