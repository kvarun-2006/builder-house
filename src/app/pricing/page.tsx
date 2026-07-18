"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const plans = [
  {
    name: "Coworking",
    price: "2,000",
    unit: "/month",
    description: "Full access to the dedicated workspace",
    features: [
      "Dedicated desk",
      "High-speed Wi-Fi",
      "Power outlets",
      "Community access",
    ],
  },
  {
    name: "Shared Bed",
    price: "4,000",
    unit: "/month",
    description: "Affordable shared accommodation (without food)",
    popular: true,
    features: [
      "Shared room",
      "Workspace access",
      "Wi-Fi included",
      "Community access",
    ],
  },
  {
    name: "Private Room",
    price: "6,000",
    unit: "/month",
    description: "Your own private room with full workspace access",
    features: [
      "Private room",
      "Dedicated desk",
      "Wi-Fi included",
      "Community access",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <PageTransition>
          <section className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                  Founding Member Pricing
                </h1>
                <p className="mt-4 text-lg text-gray-500">
                  Planned introductory pricing available only for waitlist
                  members
                </p>
              </div>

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
                    <h2 className="text-lg font-bold text-gray-900">
                      {plan.name}
                    </h2>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-sm text-gray-500">₹</span>
                      <span className="text-4xl font-bold text-gray-900">
                        {plan.price}
                      </span>
                      <span className="text-sm text-gray-500">
                        {plan.unit}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-gray-500">
                      {plan.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {plan.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-3 text-sm text-gray-600"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/waitlist"
                      className={`mt-8 block text-center py-3 rounded-full font-medium text-sm transition-colors ${
                        plan.popular
                          ? "bg-cyan-500 hover:bg-cyan-600 text-white"
                          : "bg-gray-100 hover:bg-gray-200 text-gray-900"
                      }`}
                    >
                      Join Waitlist
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-16 max-w-3xl mx-auto">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                  <p className="text-sm text-amber-800 leading-relaxed">
                    <strong>Disclaimer:</strong> These prices are planned
                    introductory prices for our first waitlist members and are
                    NOT a binding offer. Final pricing, facilities and
                    inclusions may change before launch based on the final
                    property, setup costs and operational requirements.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </PageTransition>
      </main>
      <Footer />
    </>
  );
}
