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
export function WhyChooseUsSection() {
  return (
      <section className="bg-[#f4f4f2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              The Aurelia Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1a1a1a] mt-2">
              Why Discerning Clients Choose Us
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Vetted Uniformed Chauffeurs",
                desc: "Background-verified, English-speaking chauffeurs trained in VIP etiquette and defensive driving.",
              },
              {
                icon: Clock,
                title: "Guaranteed Punctuality",
                desc: "Real-time flight tracking and 15-minute early arrival policy for every airport and corporate pickup.",
              },
              {
                icon: Award,
                title: "Transparent 10% Advance",
                desc: "No hidden surcharges. Calculate your exact fare upfront and confirm with just a 10% advance.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-[#e4e4e7] bg-white p-7 text-center space-y-3"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB]/15 text-[#2563EB]">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1a1a1a]">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

  );
}

