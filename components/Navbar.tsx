"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, Crown } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Car Collection" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#2563EB]/20 bg-[#0f0f0f]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2563EB]/60 bg-[#2563EB]/10 text-[#2563EB] transition-transform duration-300 group-hover:scale-105">
            <Crown className="h-5 w-5" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-wide text-white">
              {SITE_CONFIG.brandName}
            </span>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#2563EB]">
              Luxury Chauffeur
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-200 transition-colors hover:text-[#2563EB]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 text-sm text-neutral-300 hover:text-[#2563EB] transition-colors"
          >
            <Phone className="h-4 w-4 text-[#2563EB]" />
            <span>{SITE_CONFIG.phone}</span>
          </a>
          <Link href="/#booking">
            <Button variant="gold" size="sm">
              Book Now
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-md p-2 text-neutral-200 hover:bg-white/10"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0f0f0f] px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2 text-base font-medium text-neutral-200 hover:bg-white/5 hover:text-[#2563EB]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <Link href="/#booking" onClick={() => setMobileOpen(false)}>
              <Button variant="gold" className="w-full">
                Book Your Chauffeur
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
