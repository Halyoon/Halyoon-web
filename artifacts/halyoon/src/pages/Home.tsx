import React from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import WhatItDoes from "@/components/sections/WhatItDoes";
import HowItWorks from "@/components/sections/HowItWorks";
import TfoleKids from "@/components/sections/TfoleKids";
import Features from "@/components/sections/Features";
import WhyHalyoon from "@/components/sections/WhyHalyoon";
import WhoItsFor from "@/components/sections/WhoItsFor";
import Metrics from "@/components/sections/Metrics";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary-foreground relative">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[120px]" />
      </div>
      
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Problem />
          <WhatItDoes />
          <HowItWorks />
          <TfoleKids />
          <Features />
          <WhyHalyoon />
          <WhoItsFor />
          <Metrics />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}
