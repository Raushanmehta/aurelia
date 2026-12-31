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
export function AboutSection() {
  return (
      <section className="bg-[#f4f4f2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
          <div className="relative h-80 sm:h-96 overflow-hidden rounded-2xl shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80"
              alt="Chauffeur-driven luxury car rental fleet in Patna, Bihar"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              About {SITE_CONFIG.brandName}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1a1a1a]">
              Redefining Executive &amp; Royal Travel
            </h2>
            <p className="text-neutral-700 leading-relaxed">
              We curate a pristine fleet of luxury sedans, premium SUVs, and
              wedding limousines, paired with uniformed, background-verified
              chauffeurs. Every journey is backed by transparent pricing and
              24/7 concierge support.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-white p-4 border border-[#e4e4e7]">
                <p className="font-serif text-2xl font-bold text-[#2563EB]">
                  10%
                </p>
                <p className="text-xs text-neutral-600 mt-1">
                  Advance to Lock Your Car
                </p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-[#e4e4e7]">
                <p className="font-serif text-2xl font-bold text-[#2563EB]">
                  24/7
                </p>
                <p className="text-xs text-neutral-600 mt-1">
                  Concierge &amp; Dispatch
                </p>
              </div>
            </div>
            <Link href="/about" className="inline-block pt-2">
              <Button variant="default">
                Discover Our Story <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

  );
}

