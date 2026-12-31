import React from "react";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import Link from "next/link";
import { ShieldCheck, Award, Users, Compass, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.brandName}, our mission, vision, and commitment to luxury chauffeur-driven mobility.`,
};

export default function AboutPage() {
  return (
    <div className="bg-[#f4f4f2] min-h-screen">
      <PageBreadcrumb title="About Us" />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-5">
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a]">
              Crafted for Those Who Value Time &amp; Comfort
            </h2>
            <p className="text-neutral-700 leading-relaxed">
              {SITE_CONFIG.brandName} was founded with a singular vision: to
              transform ground transportation into an effortless, refined
              experience. Whether it is a boardroom transfer, a royal wedding
              procession, or a multi-day heritage tour, our fleet is maintained
              to showroom standards.
            </p>
            <p className="text-neutral-700 leading-relaxed">
              Every vehicle is accompanied by a uniformed, background-verified
              chauffeur trained in hospitality, route optimization, and discreet
              VIP protocol.
            </p>
            <Link href="/cars" className="inline-block pt-2">
              <Button variant="gold">
                Explore Our Fleet <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="h-80 sm:h-96 overflow-hidden rounded-2xl shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury Chauffeur Fleet"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#e4e4e7] bg-white p-8 space-y-3">
            <Compass className="h-8 w-8 text-[#2563EB]" />
            <h3 className="font-serif text-2xl font-bold text-[#1a1a1a]">
              Our Mission
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              To deliver punctual, transparent, and impeccably maintained
              chauffeur-driven luxury vehicles with instant digital booking and
              24/7 concierge care.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e4e4e7] bg-white p-8 space-y-3">
            <Award className="h-8 w-8 text-[#2563EB]" />
            <h3 className="font-serif text-2xl font-bold text-[#1a1a1a]">
              Our Vision
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              To be India&apos;s most trusted luxury mobility partner for
              corporate leaders, diplomatic missions, and milestone
              celebrations.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#1a1a1a] text-white p-8 sm:p-12 grid grid-cols-1 gap-8 md:grid-cols-3 text-center">
          <div className="space-y-2">
            <ShieldCheck className="h-8 w-8 text-[#2563EB] mx-auto" />
            <h4 className="font-serif text-xl font-bold">100% Vetted Fleet</h4>
            <p className="text-xs text-neutral-400">
              GPS-tracked, sanitized, and insured luxury vehicles.
            </p>
          </div>
          <div className="space-y-2">
            <Users className="h-8 w-8 text-[#2563EB] mx-auto" />
            <h4 className="font-serif text-xl font-bold">Elite Chauffeurs</h4>
            <p className="text-xs text-neutral-400">
              Uniformed professionals with 8+ years of highway &amp; city
              experience.
            </p>
          </div>
          <div className="space-y-2">
            <Award className="h-8 w-8 text-[#2563EB] mx-auto" />
            <h4 className="font-serif text-xl font-bold">Zero Hidden Fees</h4>
            <p className="text-xs text-neutral-400">
              Upfront fare calculation with 10% advance confirmation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
