import React from "react";
import { HeroSection } from "@/sections/HeroSection";
import { BookingSection } from "@/sections/BookingSection";
import { AboutSection } from "@/sections/AboutSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { FeaturedCarsSection } from "@/sections/FeaturedCarsSection";
import { WhyChooseUsSection } from "@/sections/WhyChooseUsSection";
import { HowItWorksSection } from "@/sections/HowItWorksSection";
import { GallerySection } from "@/sections/GallerySection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { ContactSection } from "@/sections/ContactSection";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <BookingSection />
      <AboutSection />
      <ServicesSection />
      <FeaturedCarsSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
