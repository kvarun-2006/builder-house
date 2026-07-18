"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WaitlistForm from "@/components/WaitlistForm";
import PageTransition from "@/components/PageTransition";

export default function WaitlistPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <PageTransition>
          <WaitlistForm />
        </PageTransition>
      </main>
      <Footer />
    </>
  );
}
