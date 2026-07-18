"use client";

import AnimatedSection from "./AnimatedSection";

export default function Problem() {
  return (
    <section id="problem" className="py-24 bg-white">
      <AnimatedSection className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
          Why are we building this?
        </h2>
        <div className="mt-10 space-y-6 text-lg text-gray-500 leading-relaxed">
          <p>
            Most hostels are only for sleeping. Most coworking spaces are only
            for working. Neither understands what it actually takes to build
            something meaningful.
          </p>
          <p>
            You need a place to rest that doesn&apos;t drain your wallet, a workspace
            that actually helps you focus, and a community of people who are
            building something too.
          </p>
          <p className="text-gray-900 font-medium">
            Builder House combines affordable living with a productive work
            environment surrounded by ambitious people.
          </p>
        </div>
      </AnimatedSection>
    </section>
  );
}
