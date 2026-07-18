"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

export default function VisionPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <PageTransition>
          <section className="py-24 bg-white">
            <div className="max-w-4xl mx-auto px-6">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                  Our Vision
                </h1>
                <p className="mt-4 text-lg text-gray-500">
                  Where we are today and where we&apos;re headed
                </p>
              </div>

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
                  <h2 className="text-xl font-bold text-gray-900 mt-3">
                    Hostel + Coworking + Curated Community
                  </h2>
                  <p className="mt-4 text-gray-500 leading-relaxed">
                    Affordable living, a dedicated workspace, and a community
                    of ambitious builders. That&apos;s the foundation we&apos;re
                    building on.
                  </p>
                  <ul className="mt-6 space-y-3">
                    {[
                      "Affordable shared & private rooms",
                      "Dedicated workspace with high-speed Wi-Fi",
                      "Community of founders, freelancers & creators",
                      "Prime location near Dilsukhnagar Metro",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-gray-600"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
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
                  <h2 className="text-xl font-bold text-gray-900 mt-3">
                    Growing the Ecosystem
                  </h2>
                  <ul className="mt-6 space-y-3">
                    {[
                      "Founder meetups & workshops",
                      "Networking events & demo days",
                      "Expansion to more cities",
                      "Building tools for the community",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-gray-600"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs text-gray-400 italic">
                    This is a future vision, not a current feature
                  </p>
                </motion.div>
              </div>
            </div>
          </section>
        </PageTransition>
      </main>
      <Footer />
    </>
  );
}
