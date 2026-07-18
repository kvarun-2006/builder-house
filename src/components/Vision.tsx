"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function Vision() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Our Vision
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-8 bg-gray-50 border border-gray-100"
          >
            <span className="text-sm font-semibold text-cyan-500 uppercase tracking-wider">
              Today
            </span>
            <h3 className="text-xl font-bold text-gray-900 mt-3">
              Hostel + Coworking + Curated Community
            </h3>
            <p className="mt-4 text-gray-500 leading-relaxed">
              Affordable living, a dedicated workspace, and a community of
              ambitious builders. That&apos;s the foundation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl p-8 bg-gradient-to-br from-cyan-50 to-white border border-cyan-100"
          >
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-wider">
              Tomorrow
            </span>
            <h3 className="text-xl font-bold text-gray-900 mt-3">
              Growing the Ecosystem
            </h3>
            <ul className="mt-4 space-y-2 text-gray-500">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Founder meetups &amp; workshops
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Networking events
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Expansion to more cities
              </li>
            </ul>
            <p className="mt-4 text-xs text-gray-400 italic">
              This is a future vision, not a current feature
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
