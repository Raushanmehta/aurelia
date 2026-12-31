"use client";

import React, { useState } from "react";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { X } from "lucide-react";
import galleryData from "@/data/gallery.json";
import { GalleryItem } from "@/types";

const gallery = galleryData as GalleryItem[];
const categories = ["All", ...Array.from(new Set(gallery.map((g) => g.category)))];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? gallery
      : gallery.filter((g) => g.category === activeCategory);

  return (
    <div className="bg-[#f4f4f2] min-h-screen">
      <PageBreadcrumb title="Fleet Gallery" />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#1a1a1a] text-[#2563EB] border border-[#2563EB]"
                  : "bg-white text-neutral-700 border border-[#e4e4e7] hover:border-[#2563EB]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative h-64 overflow-hidden rounded-xl border border-[#e4e4e7] bg-neutral-900 text-left cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-300">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxItem(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxItem(null)}
            className="absolute top-6 right-6 rounded-full bg-white/10 p-2 text-white hover:bg-[#2563EB] hover:text-black"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="max-w-4xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <div className="text-center text-white">
              <h3 className="font-serif text-xl font-bold">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-neutral-400">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
