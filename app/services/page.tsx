import React from "react";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import servicesData from "@/data/services.json";
import { Service } from "@/types";
import { Button } from "@/components/ui/button";

const services = servicesData as Service[];

export const metadata = {
  title: "Our Services",
  description:
    "Corporate travel, royal wedding fleets, VIP airport transfers, and outstation luxury tours.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#f4f4f2] min-h-screen">
      <PageBreadcrumb title="Our Services" />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
        {services.map((svc, idx) => (
          <div
            key={svc.id}
            className="grid grid-cols-1 gap-8 lg:grid-cols-2 items-center rounded-2xl border border-[#e4e4e7] bg-white p-6 sm:p-8 shadow-sm"
          >
            <div
              className={`h-72 sm:h-80 overflow-hidden rounded-xl ${
                idx % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <img
                src={svc.image}
                alt={svc.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                {svc.subtitle}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#1a1a1a]">
                {svc.title}
              </h2>
              <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
                {svc.description}
              </p>
              <ul className="space-y-2 pt-2">
                {svc.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-sm text-neutral-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link href="/#booking">
                  <Button variant="gold">
                    Book This Service <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
