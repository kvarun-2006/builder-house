"use client";

import AnimatedSection from "./AnimatedSection";

export default function Location() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Location
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Located near Dilsukhnagar Metro (~1 km), keeping pricing affordable
            while remaining easily accessible.
          </p>
        </AnimatedSection>

        <AnimatedSection className="max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2!2d78.52!3d17.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIyJzEyLjAiTiA3OMKwMzEnMTIuMCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Builder House Location"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
