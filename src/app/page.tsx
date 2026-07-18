"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export default function Home() {
  useEffect(() => {
    trackEvent("page_view");
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
      <Footer />
    </>
  );
}
