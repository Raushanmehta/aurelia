"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Users,
  Snowflake,
  Settings2,
  Fuel,
  ArrowRight,
} from "lucide-react";
import { Car } from "@/types";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  const [currentImage, setCurrentImage] = useState(0);

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImage((prev) => (prev === 0 ? car.images.length - 1 : prev - 1));
  };

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImage((prev) => (prev === car.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-[#e4e4e7] bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:border-[#2563EB]/60">
      {/* Horizontal Image Slider */}
      <div className="relative h-56 w-full overflow-hidden bg-neutral-900">
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentImage * 100}%)` }}
        >
          {car.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${car.name} luxury car rental in Patna, Bihar - view ${idx + 1}`}
              className="h-full w-full shrink-0 object-cover"
              loading="lazy"
            />
          ))}
        </div>

        <span className="absolute top-3 left-3 rounded-full bg-[#1a1a1a]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] backdrop-blur-sm">
          {car.category}
        </span>

        {car.images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[#2563EB] hover:text-black"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[#2563EB] hover:text-black"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5">
              {car.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentImage(idx)}
                  aria-label={`Go to image ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    currentImage === idx
                      ? "w-5 bg-[#2563EB]"
                      : "w-1.5 bg-white/60 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3">
          <p className="text-xs font-medium uppercase tracking-wider text-[#2563EB]">
            {car.brand} â€¢ {car.model}
          </p>
          <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mt-0.5">
            {car.name}
          </h3>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-2.5 border-y border-[#f4f4f2] py-3 text-xs text-neutral-600">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#2563EB]" />
            <span>{car.seatingCapacity} Seats</span>
          </div>
          <div className="flex items-center gap-2">
            <Snowflake className="h-4 w-4 text-[#2563EB]" />
            <span>{car.ac ? "Climate AC" : "Non-AC"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Settings2 className="h-4 w-4 text-[#2563EB]" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2">
            <Fuel className="h-4 w-4 text-[#2563EB]" />
            <span>{car.fuelType}</span>
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-4 flex items-center justify-between rounded-lg bg-[#f4f4f2] px-3.5 py-2.5 border border-[#f4f4f2]">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-neutral-500">
              Per KM
            </p>
            <p className="text-base font-bold text-[#1a1a1a]">
              {formatCurrency(car.perKmPrice)}
              <span className="text-xs font-normal text-neutral-500">/km</span>
            </p>
          </div>
          <div className="h-7 w-px bg-[#e4e4e7]" />
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wider text-neutral-500">
              Per Day
            </p>
            <p className="text-base font-bold text-[#1a1a1a]">
              {formatCurrency(car.perDayPrice)}
              <span className="text-xs font-normal text-neutral-500">/day</span>
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-3 pt-1">
          <Link href={`/cars/${car.slug}`} className="w-full">
            <Button variant="outline" className="w-full" size="sm">
              View Details
            </Button>
          </Link>
          <Link href={`/?car=${car.slug}#booking`} className="w-full">
            <Button variant="gold" className="w-full" size="sm">
              Book Now <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
