"use client";

import React from "react";
import { Navbar } from "@/components/landing-page/Navbar";
import { Hero } from "@/components/landing-page/Hero";
import { TrustBar } from "@/components/landing-page/TrustBar";
import { PainStatement } from "@/components/landing-page/PainStatement";
import { Solution } from "@/components/landing-page/Solution";
import { HowItWorks } from "@/components/landing-page/HowItWorks";
import { DeepDive } from "@/components/landing-page/DeepDive";
import { AIAssistant } from "@/components/landing-page/AIAssistant";
import { Pricing } from "@/components/landing-page/Pricing";
import { Testimonials } from "@/components/landing-page/Testimonials";
import { WhoItsFor } from "@/components/landing-page/WhoItsFor";
import { FinalCTA } from "@/components/landing-page/FinalCTA";
import { Footer } from "@/components/landing-page/Footer";

export default function StagePage() {
  return (
    <main className="font-sans antialiased text-near-black">
      <Navbar />
      <Hero />
      <TrustBar />
      <PainStatement />
      <Solution />
      <HowItWorks />
      <DeepDive />
      <AIAssistant />
      <Pricing />
      <Testimonials />
      <WhoItsFor />
      <FinalCTA />
      <Footer />
    </main>
  );
}
