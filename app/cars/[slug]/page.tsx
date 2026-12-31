import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Users,
  Snowflake,
  Settings2,
  Fuel,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import carsData from "@/data/cars.json";
import { Car } from "@/types";
import { CarCard } from "@/components/CarCard";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { generateWhatsAppInquiryUrl } from "@/lib/whatsapp";

const cars = carsData as Car[];

export function generateStaticParams() {
  return cars.map((car) => ({
    slug: car.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = cars.find((c) => c.slug === slug);
  if (!car) return { title: "Car Not Found" };
  return {
    title: `${car.name} (${car.category})`,
    description: car.description,
  };
}

export default async function CarDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = cars.find((c) => c.slug === slug);

  if (!car) {
    notFound();
  }

  const relatedCars = cars
    .filter((c) => c.slug !== car.slug)
    .slice(0, 3);

  return (
    <div className="bg-[#fcfaf5] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-xs text-neutral-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[#c9a227]">
            Home
          </Link>
          <span>/</span>
          <Link href="/cars" className="hover:text-[#c9a227]">
            Car Collection
          </Link>
          <span>/</span>
          <span className="text-[#0f0f0f] font-medium">{car.name}</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Images */}
          <div className="lg:col-span-7 space-y-4">
            <div className="h-80 sm:h-[420px] overflow-hidden rounded-2xl border border-[#e5dec9] bg-neutral-900">
              <img
                src={car.images[0]}
                alt={car.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {car.images.slice(1, 4).map((img, idx) => (
                <div
                  key={idx}
                  className="h-24 sm:h-32 overflow-hidden rounded-xl border border-[#e5dec9] bg-neutral-900"
                >
                  <img
                    src={img}
                    alt={`${car.name} view ${idx + 2}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block rounded-full bg-[#0f0f0f] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#c9a227]">
                {car.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0f0f0f] mt-3">
                {car.name}
              </h1>
              <p className="text-sm text-neutral-500 mt-1">
                {car.brand} • {car.model}
              </p>
            </div>

            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              {car.description}
            </p>

            {/* Pricing Box */}
            <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#0f0f0f] p-5 text-white border border-[#c9a227]/30">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                  Per KM Rate
                </p>
                <p className="text-2xl font-bold text-[#c9a227]">
                  {formatCurrency(car.perKmPrice)}
                  <span className="text-xs font-normal text-neutral-400">
                    /km
                  </span>
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                  Per Day Rate
                </p>
                <p className="text-2xl font-bold text-white">
                  {formatCurrency(car.perDayPrice)}
                  <span className="text-xs font-normal text-neutral-400">
                    /day
                  </span>
                </p>
              </div>
              <div className="col-span-2 border-t border-white/10 pt-3 flex justify-between text-xs text-neutral-300">
                <span>Driver Allowance: {formatCurrency(car.driverAllowance)}/day</span>
                <span>Min: {car.minKmPerDay} KM/day</span>
              </div>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2.5 rounded-lg border border-[#e5dec9] bg-white p-3">
                <Users className="h-4 w-4 text-[#c9a227]" />
                <span>{car.seatingCapacity} Passengers</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg border border-[#e5dec9] bg-white p-3">
                <Snowflake className="h-4 w-4 text-[#c9a227]" />
                <span>{car.ac ? "Climate AC" : "Standard"}</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg border border-[#e5dec9] bg-white p-3">
                <Settings2 className="h-4 w-4 text-[#c9a227]" />
                <span>{car.transmission}</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg border border-[#e5dec9] bg-white p-3">
                <Fuel className="h-4 w-4 text-[#c9a227]" />
                <span>{car.fuelType}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href={`/?car=${car.slug}#booking`} className="flex-1">
                <Button variant="gold" size="lg" className="w-full">
                  Book Now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a
                href={generateWhatsAppInquiryUrl(car.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Inquiry
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Features & Conditions */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-[#e5dec9] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-[#0f0f0f] mb-4">
              Luxury Features
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-neutral-700">
              {car.features.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#c9a227] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#e5dec9] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-[#0f0f0f] mb-4">
              Booking Conditions
            </h2>
            <ul className="space-y-3 text-sm text-neutral-700">
              {car.bookingConditions.map((cond, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#c9a227] shrink-0 mt-0.5" />
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Cars */}
        <div className="mt-16">
          <h2 className="font-serif text-3xl font-bold text-[#0f0f0f] mb-8">
            Related Vehicles
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedCars.map((rel) => (
              <CarCard key={rel.id} car={rel} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
