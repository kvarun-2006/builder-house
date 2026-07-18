"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <PageTransition>
          <section className="py-24 bg-white">
            <div className="max-w-3xl mx-auto px-6 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                Why are we building this?
              </h1>
              <div className="mt-12 space-y-8 text-lg text-gray-500 leading-relaxed text-left">
                <p>
                  Most hostels are only for sleeping. Most coworking spaces are
                  only for working. Neither understands what it actually takes
                  to build something meaningful.
                </p>
                <p>
                  You&apos;re a founder working late nights, a freelancer needing
                  focus, a student with big ambitions, or a creator looking for
                  a space that gets it. You don&apos;t just need a bed. You
                  don&apos;t just need a desk. You need an environment that
                  pushes you forward.
                </p>
                <p>
                  Hostels give you a roof but no workspace. Coworking spaces
                  give you a desk but no affordable place to rest. The gap
                  between them is where builders fall through.
                </p>
                <p className="text-gray-900 font-medium text-xl border-l-4 border-cyan-400 pl-6">
                  Builder House combines affordable living with a productive
                  work environment surrounded by ambitious people.
                </p>
                <p>
                  We&apos;re building the space we always wished existed - a place
                  where you can wake up, walk to your desk, and start building
                  alongside others who are doing the same.
                </p>
              </div>
            </div>
          </section>
        </PageTransition>
      </main>
      <Footer />
    </>
  );
}
