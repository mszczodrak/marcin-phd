"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden bg-transparent pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-200/20 via-transparent to-transparent" />

      <div className="relative z-10 container px-6 md:px-12 lg:px-24 mx-auto flex flex-col items-start justify-center">
        <div className="max-w-4xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-sans font-medium tracking-tighter text-zinc-900 leading-[1.08]">
              Deterministic Digital Twins. <br className="hidden md:block" />
              <span className="text-zinc-400">
                For Cyber-Physical Systems.
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <p className="text-lg sm:text-xl md:text-2xl text-zinc-700 font-light max-w-3xl leading-relaxed">
              What traditional EDA does at the transistor level, we do at the microcontroller level—simulating multi-MCU networks, their communication buses, and physical interactions in vehicles, homes, robots, and drones.
            </p>
            <p className="text-sm sm:text-base text-zinc-500 font-light max-w-2xl leading-relaxed">
              Marcin Szczodrak, PhD — Founder &amp; CEO of{" "}
              <a
                href="https://refractsystems.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-800 underline underline-offset-4 decoration-zinc-300 hover:decoration-zinc-700 transition-colors"
              >
                Refract Systems
              </a>
              . Previously Figure (Hire #1), Tesla, Google Brain/X, and Nest.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pt-4 flex flex-wrap items-center gap-4"
          >
            <a
              href="https://virtmcu.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-white font-medium text-sm sm:text-base bg-zinc-900 hover:bg-zinc-800 px-6 py-3 rounded-full shadow-sm transition-all"
            >
              Try VirtMCU
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              href="#refract-systems"
              className="group inline-flex items-center gap-2 text-zinc-900 font-medium text-sm sm:text-base border border-zinc-200 bg-white hover:bg-zinc-50 px-6 py-3 rounded-full shadow-sm transition-all"
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="mailto:contact@marcin.phd"
              className="text-zinc-500 hover:text-zinc-900 font-light text-sm sm:text-base px-2 py-2 transition-colors"
            >
              contact@marcin.phd
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
