"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import carsData from "@/data/cars.json";
import { Car, CarCategory } from "@/types";
import { CarCard } from "@/components/CarCard";

const cars = carsData as Car[];

const CATEGORIES: ("All" | CarCategory)[] = [
  "All",
  "Economy",
  "Sedan",
  "SUV",
  "Luxury Sedan",
  "Premium SUV",
  "Wedding Cars",
  "VIP Cars",
];

export default function CarsPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | CarCategory>(
    "All"
  );

  const filteredCars =
    selectedCategory === "All"
      ? cars
      : cars.filter((c) => c.category === selectedCategory);

  return (
    <div className="bg-[#f4f4f2] min-h-screen">
      <section className="bg-black text-white py-20 sm:py-24 border-b border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-sm font-medium text-zinc-400"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
            <span className="text-[#2563EB]">Car Collection</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Car Collection<span className="text-[#2563EB]">*</span>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${selectedCategory === cat
                ? "bg-[#1a1a1a] text-[#2563EB] border border-[#2563EB]"
                : "bg-white text-neutral-700 border border-[#e4e4e7] hover:border-[#2563EB]"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>
    </div>
  );
}
