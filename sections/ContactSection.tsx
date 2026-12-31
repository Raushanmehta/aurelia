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
export function ContactSection() {
  return (
      <section className="bg-[#f4f4f2] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              24/7 Concierge Desk
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a]">
              Need a Custom Corporate or Wedding Fleet?
            </h2>
            <p className="text-sm text-neutral-600">
              Reach our dispatch team directly for multi-car convoys, VIP
              airport protocols, or bespoke itineraries.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-sm text-neutral-700">
              <span className="flex items-center gap-1.5">
                <Phone className="h-4 w-4 text-[#2563EB]" />
                {SITE_CONFIG.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="h-4 w-4 text-[#2563EB]" />
                {SITE_CONFIG.email}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#2563EB]" />
                New Delhi
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={generateWhatsAppInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="gold" size="lg">
                <img src="/whatsapp-icon.webp" alt="WhatsApp" className="h-5 w-5 object-contain" />
                WhatsApp Concierge
              </Button>
            </a>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Contact Page
              </Button>
            </Link>
          </div>
        </div>
      </section>
  );
}

