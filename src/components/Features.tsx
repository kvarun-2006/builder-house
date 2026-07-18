"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    title: "Affordable Stay",
    description:
      "Shared accommodation, private rooms, and flexible monthly plans designed for builders on a budget.",
    icon: "🏠",
    details: ["Shared beds", "Private rooms", "Monthly plans"],
  },
  {
    title: "Dedicated Workspace",
    description:
      "Comfortable desks, high-speed Wi-Fi, and a productive environment built for focus.",
    icon: "💻",
    details: ["Comfortable desks", "High-speed Wi-Fi", "Productive environment"],
  },
  {
    title: "Ambitious Community",
    description:
      "Surrounded by founders, students, freelancers, creators, developers and designers who are building.",
    icon: "🤝",
    details: ["Founders", "Students", "Freelancers", "Creators"],
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Everything you need to build
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            A space designed around what actually matters
          </p>
        </AnimatedSection>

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
              <h3 className="text-xl font-bold text-gray-900">
                {feature.title}
              </h3>
              <p className="mt-3 text-gray-500 leading-relaxed">
                {feature.description}
              </p>
              <ul className="mt-6 space-y-2">
                {feature.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
