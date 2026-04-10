"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function Packages() {
  const packages = [
    { title: "Basic", desc: "Inspection & minor fixes" },
    { title: "Standard", desc: "Lighting & upgrades" },
    { title: "Premium", desc: "Full modernization" },
  ];

  return (
    <section id="packages" className="py-20">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10">
          Service Packages
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="border p-6 rounded-xl text-center"
            >
              <h3 className="font-bold text-xl mb-2">{pkg.title}</h3>
              <p className="mb-4">{pkg.desc}</p>
              <button className="btn-primary">Select</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}