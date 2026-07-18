"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/50 via-white to-white" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span className="bg-cyan-100 text-cyan-700 text-xs font-medium px-3 py-1.5 rounded-full">
            Near Dilsukhnagar Metro (~1 km)
          </span>
          <span className="bg-amber-100 text-amber-700 text-xs font-medium px-3 py-1.5 rounded-full">
            Launching Soon
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900"
        >
          The Builder House
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-xl md:text-2xl font-medium text-cyan-500 mt-4 tracking-wide"
        >
          Live. Work. Build.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-lg text-gray-500 mt-6 max-w-2xl mx-auto leading-relaxed"
        >
          An affordable hostel + coworking space for founders, freelancers,
          creators and ambitious students.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/waitlist"
            onClick={() => trackEvent("cta_click", { cta: "reserve_hero" })}
            className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors shadow-lg shadow-cyan-500/25"
          >
            Reserve Your Spot
          </Link>
          <Link
            href="/about"
            onClick={() => trackEvent("cta_click", { cta: "learn_more" })}
            className="text-gray-600 hover:text-gray-900 font-medium px-8 py-4 rounded-full text-lg transition-colors border border-gray-200 hover:border-gray-300"
          >
            Learn More
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 mx-auto w-full max-w-3xl h-64 md:h-80 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center"
        >
          <p className="text-gray-400 text-sm">
            Premium workspace concept render
          </p>
        </motion.div>
      </div>
    </section>
  );
}
