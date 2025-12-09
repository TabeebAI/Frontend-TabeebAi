"use client";

import HeroSection from "./section/HeroSection";
import HowItWorksSection from "./section/HowItWorksSection";
import AIPoweredFeatures  from "./section/AIPoweredFeaturesSection";
import TestimonialsSection  from "./section/TestimonialsSection";
import CtaSection  from "./section/CtaSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <AIPoweredFeatures />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
