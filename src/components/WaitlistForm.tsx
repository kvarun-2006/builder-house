"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { trackEvent } from "@/lib/analytics";

const occupations = [
  "Student",
  "Founder",
  "Freelancer",
  "Employee",
  "Creator",
  "Business Owner",
  "Other",
];

const stayDurations = [
  "Less than 1 month",
  "1-3 months",
  "3-6 months",
  "6+ months",
];

export default function WaitlistForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    city: "",
    occupation: "",
    interested_in: [] as string[],
    stay_duration: "",
    pricing_interest: "",
    additional_comments: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleCheckbox(value: string) {
    setFormData((prev) => {
      const updated = prev.interested_in.includes(value)
        ? prev.interested_in.filter((v) => v !== value)
        : [...prev.interested_in, value];
      return { ...prev, interested_in: updated };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    trackEvent("form_submit");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      window.location.href = "/success";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="waitlist" className="py-24 bg-gray-50">
      <div className="max-w-2xl mx-auto px-6">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Join the Waitlist
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Be among the first to know when we launch
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6"
            onFocus={() => trackEvent("form_start")}
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                name="full_name"
                required
                value={formData.full_name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all text-gray-900"
                placeholder="Your full name"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all text-gray-900"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all text-gray-900"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all text-gray-900"
                  placeholder="Your city"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Occupation *
                </label>
                <select
                  name="occupation"
                  required
                  value={formData.occupation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all text-gray-900 bg-white"
                >
                  <option value="">Select occupation</option>
                  {occupations.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Interested In *
              </label>
              <div className="flex gap-4">
                {["Hostel", "Coworking", "Both"].map((option) => (
                  <label
                    key={option}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border cursor-pointer transition-all text-sm ${
                      formData.interested_in.includes(option)
                        ? "border-cyan-400 bg-cyan-50 text-cyan-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.interested_in.includes(option)}
                      onChange={() => handleCheckbox(option)}
                      className="sr-only"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                How long would you stay? *
              </label>
              <select
                name="stay_duration"
                required
                value={formData.stay_duration}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all text-gray-900 bg-white"
              >
                <option value="">Select duration</option>
                {stayDurations.map((dur) => (
                  <option key={dur} value={dur}>
                    {dur}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Would you join at our planned introductory pricing? *
              </label>
              <div className="flex gap-4">
                {["Definitely", "Maybe", "Not Likely"].map((option) => (
                  <label
                    key={option}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border cursor-pointer transition-all text-sm ${
                      formData.pricing_interest === option
                        ? "border-cyan-400 bg-cyan-50 text-cyan-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pricing_interest"
                      value={option}
                      checked={formData.pricing_interest === option}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Anything you&apos;d love to have? (Optional)
              </label>
              <textarea
                name="additional_comments"
                rows={3}
                value={formData.additional_comments}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all text-gray-900 resize-none"
                placeholder="Share your thoughts..."
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm bg-red-50 p-3 rounded-xl">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || formData.interested_in.length === 0 || !formData.pricing_interest}
              className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-full text-lg transition-colors shadow-lg shadow-cyan-500/25"
            >
              {loading ? "Submitting..." : "Reserve My Spot"}
            </button>
          </motion.form>
        </AnimatedSection>
      </div>
    </section>
  );
}
