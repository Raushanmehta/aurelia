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
export function HeroSection() {
  return (
      <section className="relative w-full min-h-[85vh] bg-black p-4 sm:p-4 md:p-5 flex flex-col justify-between overflow-hidden">
        <div className="relative w-full flex-1 rounded-[22px] sm:rounded-[28px] md:rounded-[34px] overflow-hidden flex flex-col justify-end border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <div
            className="absolute inset-0 bg-cover bg-center brightness-90 contrast-[1.02]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30 pointer-events-none" />

          <div className="relative z-10 w-full px-6 sm:px-10 md:px-12 lg:px-14 pb-8 sm:pb-10 md:pb-12 pt-24 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-4 py-1 -skew-x-12 shadow-[0_8px_26px_rgba(37,99,235,0.5)]">
                <span className="skew-x-12 text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Chauffeur-Driven Excellence
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.98] text-[#EBE7DC]">
                Arrive in{" "}
                <span className="text-[#2563EB]">Unmatched Luxury</span> &amp;
                Prestige
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                Experience bespoke chauffeur-driven mobility across India. From
                Mercedes-Benz &amp; BMW flagships to Toyota Fortuner &amp; Innova
                Crystaâ€”reserve in seconds with 10% advance and instant WhatsApp
                confirmation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="#booking"
                className="group relative inline-flex items-center gap-3.5 pl-6 pr-1.5 py-1.5 rounded-full bg-white text-black font-medium text-sm shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <span className="tracking-[-0.01em] text-neutral-900 font-semibold">
                  Book Your Ride
                </span>
                <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
              <a
                href={generateWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.45)] hover:bg-[#1d4ed8] transition-all duration-200 hover:scale-105"
              >
                <img src="/whatsapp-icon.webp" alt="WhatsApp" className="h-5 w-5 object-contain" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

  );
}

