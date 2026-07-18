"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const features = [
  {
    title: "Affordable Stay",
    description:
      "Shared accommodation, private rooms, and flexible monthly plans designed for builders on a budget.",
    icon: "🏠",
    details: [
      "Shared beds from ₹4,000/mo",
      "Private rooms from ₹6,000/mo",
      "Flexible monthly plans",
      "No long-term lock-in",
    ],
  },
  {
    title: "Dedicated Workspace",
    description:
      "Comfortable desks, high-speed Wi-Fi, and a productive environment built for focus.",
    icon: "💻",
    details: [
      "Ergonomic desks & chairs",
      "High-speed Wi-Fi",
      "Power outlets at every seat",
      "Quiet, productive environment",
    ],
  },
  {
    title: "Ambitious Community",
    description:
      "Surrounded by founders, students, freelancers, creators, developers and designers who are building.",
    icon: "🤝",
    details: [
      "Founders & startup teams",
      "Students & researchers",
      "Freelancers & remote workers",
      "Creators & developers",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <PageTransition>
          <section className="py-24 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                  Everything you need to build
                </h1>
                <p className="mt-4 text-lg text-gray-500">
                  A space designed around what actually matters
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {features.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {feature.title}
                    </h2>
                    <p className="mt-3 text-gray-500 leading-relaxed">
                      {feature.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {feature.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-center gap-3 text-sm text-gray-600"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </PageTransition>
      </main>
      <Footer />
    </>
  );
}
