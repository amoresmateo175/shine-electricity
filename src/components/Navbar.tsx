"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm fixed w-full z-50">
      <div className="container h-[72px] flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="font-bold text-xl text-[var(--primary)]">
          Shine Electricity
        </h1>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          
          <a className="text-sm font-medium hover:text-[var(--primary)] transition">
            About
          </a>

          <a className="text-sm font-medium hover:text-[var(--primary)] transition">
            Services
          </a>

          <a className="text-sm font-medium hover:text-[var(--primary)] transition">
            Packages
          </a>

          {/* CTA FIXED */}
          <a
            href="#contact"
            className="bg-[var(--accent)] text-black text-sm font-semibold px-4 py-2 rounded-lg transition hover:opacity-90"
          >
            Request Service
          </a>
        </div>

        {/* Mobile button */}
        <button onClick={() => setOpen(!open)} className="md:hidden">
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white px-6 pb-4 flex flex-col gap-4"
          >
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#packages">Packages</a>
            <a href="#contact" className="btn-primary">
              Request Service
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}