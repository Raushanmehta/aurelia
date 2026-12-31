import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Award,
  Sparkles,
  Star,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import carsData from "@/data/cars.json";
import servicesData from "@/data/services.json";
import testimonialsData from "@/data/testimonials.json";
import faqsData from "@/data/faqs.json";
import galleryData from "@/data/gallery.json";
import { Car, Service, Testimonial, FAQ, GalleryItem } from "@/types";
import { CarCard } from "@/components/CarCard";
import { BookingForm } from "@/components/BookingForm";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { MotionSection } from "@/components/MotionSection";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/config";
import { generateWhatsAppInquiryUrl } from "@/lib/whatsapp";

const cars = carsData as Car[];
const featuredCars = cars.filter((c) => c.featured);
const services = servicesData as Service[];
const testimonials = testimonialsData as Testimonial[];
const faqs = (faqsData as FAQ[]).slice(0, 4);
const gallery = (galleryData as GalleryItem[]).slice(0, 6);
export function TestimonialsSection() {
  return (
      <section className="bg-[#f4f4f2] py-16 sm:py-20 text-[#1a1a1a] border-t border-black/[0.08]">
        <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Client Stories
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              Trusted by Executives &amp; Families
            </h2>
          </div>
          <TestimonialCarousel testimonials={testimonials} />
        </MotionSection>
      </section>

  );
}

