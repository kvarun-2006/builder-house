"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

export default function LocationPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <PageTransition>
          <section className="py-24 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                  Location
                </h1>
                <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
                  Located near Dilsukhnagar Metro (~1 km), keeping pricing
                  affordable while remaining easily accessible.
                </p>
              </div>

              <div className="max-w-4xl mx-auto">
                <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2!2d78.52!3d17.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIyJzEyLjAiTiA3OMKwMzEnMTIuMCJF!5e0!3m2!1sen!2sin!4v1"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Builder House Location"
                  />
                </div>

                <div className="mt-8 grid sm:grid-cols-3 gap-6">
                  <div className="bg-white rounded-xl p-6 border border-gray-100">
                    <p className="text-sm text-gray-400 uppercase tracking-wider font-medium">
                      Area
                    </p>
                    <p className="mt-2 text-gray-900 font-semibold">
                      Dilsukhnagar, Hyderabad
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6 border border-gray-100">
                    <p className="text-sm text-gray-400 uppercase tracking-wider font-medium">
                      Metro
                    </p>
                    <p className="mt-2 text-gray-900 font-semibold">
                      ~1 km walk
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6 border border-gray-100">
                    <p className="text-sm text-gray-400 uppercase tracking-wider font-medium">
                      Why Here
                    </p>
                    <p className="mt-2 text-gray-900 font-semibold">
                      Affordable &amp; accessible
                    </p>
                  </div>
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
