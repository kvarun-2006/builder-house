"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const plans = [
  {
    name: "Coworking",
    price: "2,000",
    unit: "/month",
    description: "Full access to the dedicated workspace",
  },
  {
    name: "Shared Bed",
    price: "4,000",
    unit: "/month",
    description: "Affordable shared accommodation (without food)",
    popular: true,
  },
  {
    name: "Private Room",
    price: "6,000",
    unit: "/month",
    description: "Your own private room with workspace access",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Founding Member Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Planned introductory pricing available only for waitlist members
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative rounded-2xl p-8 border ${
                plan.popular
                  ? "border-cyan-200 bg-cyan-50/50 shadow-lg shadow-cyan-500/10"
                  : "border-gray-100 bg-white shadow-sm"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-white text-xs font-semibold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-sm text-gray-500">₹</span>
                <span className="text-4xl font-bold text-gray-900">
                  {plan.price}
                </span>
                <span className="text-sm text-gray-500">{plan.unit}</span>
              </div>
              <p className="mt-3 text-sm text-gray-500">{plan.description}</p>
              <a
                href="#waitlist"
                className={`mt-6 block text-center py-3 rounded-full font-medium text-sm transition-colors ${
                  plan.popular
                    ? "bg-cyan-500 hover:bg-cyan-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-900"
                }`}
              >
                Join Waitlist
              </a>
            </motion.div>
          ))}
        </div>

        <AnimatedSection className="mt-12 max-w-3xl mx-auto">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Disclaimer:</strong> These prices are planned introductory
              prices for our first waitlist members and are NOT a binding offer.
              Final pricing, facilities and inclusions may change before launch
              based on the final property, setup costs and operational
              requirements.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
