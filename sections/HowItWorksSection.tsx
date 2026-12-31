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
export function HowItWorksSection() {
  return (
      <section className="bg-[#f4f4f2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Seamless Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1a1a1a] mt-2">
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Select Your Vehicle",
                desc: "Browse our curated sedans, SUVs, and VIP limousines.",
              },
              {
                step: "02",
                title: "Calculate Your Fare",
                desc: "Choose Per KM, Per Day, Local, or Wedding package.",
              },
              {
                step: "03",
                title: "Confirm via WhatsApp",
                desc: "Submit your itinerary and pay 10% advance to lock the car.",
              },
              {
                step: "04",
                title: "Enjoy Your Journey",
                desc: "Your uniformed chauffeur arrives 15 minutes ahead of schedule.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-xl bg-white p-6 border border-[#e4e4e7] space-y-2"
              >
                <span className="font-serif text-3xl font-bold text-[#2563EB]">
                  {s.step}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#1a1a1a]">
                  {s.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

  );
}

