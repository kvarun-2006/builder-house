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
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 mx-auto w-full max-w-3xl rounded-2xl border border-gray-200 shadow-xl overflow-hidden bg-white"
        >
          {/* Browser bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-300" />
              <div className="w-3 h-3 rounded-full bg-yellow-300" />
              <div className="w-3 h-3 rounded-full bg-green-300" />
            </div>
            <div className="flex-1 mx-4">
              <div className="bg-white rounded-lg px-3 py-1 text-xs text-gray-400 border border-gray-200">
                thebuilderhouse.com
              </div>
            </div>
          </div>

          {/* Workspace illustration */}
          <div className="relative h-52 md:h-64 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 md:p-8">
            {/* Desk */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%] h-3 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 rounded-sm" />

            {/* Monitor */}
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-40 md:w-52 h-28 md:h-36 bg-gray-950 rounded-lg border-2 border-gray-700 flex flex-col overflow-hidden">
              {/* Screen */}
              <div className="flex-1 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-purple-500/20 p-3 md:p-4">
                {/* Code lines */}
                <div className="space-y-1.5">
                  <div className="flex gap-1.5">
                    <div className="h-1.5 w-8 bg-cyan-400 rounded-full" />
                    <div className="h-1.5 w-12 bg-gray-500 rounded-full" />
                    <div className="h-1.5 w-6 bg-purple-400 rounded-full" />
                  </div>
                  <div className="flex gap-1.5 pl-3">
                    <div className="h-1.5 w-10 bg-amber-400 rounded-full" />
                    <div className="h-1.5 w-14 bg-cyan-300 rounded-full" />
                  </div>
                  <div className="flex gap-1.5 pl-3">
                    <div className="h-1.5 w-6 bg-green-400 rounded-full" />
                    <div className="h-1.5 w-16 bg-gray-500 rounded-full" />
                  </div>
                  <div className="flex gap-1.5 pl-3">
                    <div className="h-1.5 w-12 bg-pink-400 rounded-full" />
                    <div className="h-1.5 w-8 bg-cyan-400 rounded-full" />
                  </div>
                  <div className="flex gap-1.5">
                    <div className="h-1.5 w-6 bg-purple-400 rounded-full" />
                    <div className="h-1.5 w-10 bg-amber-300 rounded-full" />
                  </div>
                  <div className="flex gap-1.5">
                    <div className="h-1.5 w-4 bg-gray-500 rounded-full" />
                  </div>
                </div>
              </div>
              <div className="h-2 bg-gray-900 flex items-center justify-center">
                <div className="w-6 h-0.5 bg-gray-700 rounded-full" />
              </div>
            </div>

            {/* Monitor stand */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-6 h-3 bg-gray-700" />

            {/* Coffee mug */}
            <div className="absolute bottom-9 left-[18%] md:left-[15%]">
              <div className="w-5 h-6 bg-white rounded-b-lg border border-gray-300">
                <div className="absolute -right-1.5 top-1 w-2 h-3 border border-gray-300 rounded-r-full" />
              </div>
              {/* Steam */}
              <div className="absolute -top-3 left-1 w-0.5 h-2 bg-white/20 rounded-full" />
              <div className="absolute -top-4 left-2.5 w-0.5 h-2.5 bg-white/15 rounded-full" />
            </div>

            {/* Plant */}
            <div className="absolute bottom-9 right-[15%] md:right-[12%]">
              <div className="w-5 h-4 bg-amber-700 rounded-b-lg" />
              <div className="absolute -top-3 left-0.5 w-4 h-4">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-green-600" />
                <div className="absolute bottom-2 left-0 w-2.5 h-2 bg-green-500 rounded-full" />
                <div className="absolute bottom-1 right-0 w-2 h-2.5 bg-green-400 rounded-full" />
              </div>
            </div>

            {/* Floating elements - people/community */}
            <div className="absolute top-4 right-6 flex -space-x-2">
              <div className="w-7 h-7 rounded-full bg-cyan-400 border-2 border-gray-900 flex items-center justify-center text-[10px] text-white font-bold">S</div>
              <div className="w-7 h-7 rounded-full bg-purple-400 border-2 border-gray-900 flex items-center justify-center text-[10px] text-white font-bold">R</div>
              <div className="w-7 h-7 rounded-full bg-amber-400 border-2 border-gray-900 flex items-center justify-center text-[10px] text-white font-bold">A</div>
              <div className="w-7 h-7 rounded-full bg-pink-400 border-2 border-gray-900 flex items-center justify-center text-[10px] text-white font-bold">+5</div>
            </div>

            {/* Wi-Fi icon */}
            <div className="absolute top-4 left-6">
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-4 h-0.5 bg-cyan-400/60 rounded-full" />
                <div className="w-6 h-0.5 bg-cyan-400/40 rounded-full" />
                <div className="w-8 h-0.5 bg-cyan-400/20 rounded-full" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
