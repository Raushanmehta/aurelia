import React from "react";
import Link from "next/link";
import { Crown, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { generateWhatsAppInquiryUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative w-full bg-black text-white pt-16 pb-6 overflow-hidden border-t border-zinc-900">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(37,99,235,0.16),transparent)] pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 pb-14">
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 group transition-transform duration-200 hover:scale-105"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2563EB]/60 bg-[#2563EB]/10 text-[#2563EB]">
                <Crown className="h-5 w-5" />
              </div>
              <span className="text-xl md:text-2xl font-bold tracking-tight text-white group-hover:text-[#2563EB] transition-colors">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-[260px]">
              {SITE_CONFIG.tagline}. Delivering impeccably maintained luxury
              sedans, SUVs, and VIP limousines with vetted chauffeurs.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <h3 className="text-white text-lg font-semibold mb-5 tracking-tight flex items-center gap-2">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3 p-0 m-0 list-none text-sm text-zinc-400">
              <li>
                <Link href="/cars" className="hover:text-[#2563EB] transition-colors duration-200 block py-0.5">
                  Car Collection
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#2563EB] transition-colors duration-200 block py-0.5">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#2563EB] transition-colors duration-200 block py-0.5">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#2563EB] transition-colors duration-200 block py-0.5">
                  Fleet Gallery
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-[#2563EB] transition-colors duration-200 block py-0.5">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#2563EB] transition-colors duration-200 block py-0.5">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start relative">
            <h3 className="text-white text-lg font-semibold mb-5 tracking-tight flex items-center gap-2">
              Legal & Policies
              <span className="relative flex h-2 w-2 ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563EB] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563EB] shadow-[0_0_8px_#2563EB]" />
              </span>
            </h3>
            <ul className="flex flex-col gap-3 p-0 m-0 list-none text-sm text-zinc-400">
              <li className="flex items-center gap-2">
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-[#2563EB] transition-colors duration-200 block py-0.5"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#2563EB] transition-colors duration-200 block py-0.5"
                >
                  Privacy Policy
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Link
                  href="/cancellation-refund-policy"
                  className="hover:text-[#2563EB] transition-colors duration-200 block py-0.5"
                >
                  Cancellation & Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start">
            <h3 className="text-white text-lg font-semibold mb-5 tracking-tight flex items-center gap-2">
              24/7 Concierge
            </h3>
            <ul className="flex flex-col gap-3.5 p-0 m-0 list-none text-sm text-zinc-300">
              <li className="flex items-start gap-3 hover:text-white transition-colors duration-200 group py-0.5">
                <MapPin className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
                <span className="text-zinc-300 leading-relaxed">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-start gap-3 hover:text-white transition-colors duration-200 group py-0.5">
                <Phone className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="text-zinc-300 group-hover:text-[#2563EB] transition-colors leading-relaxed"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 hover:text-white transition-colors duration-200 group py-0.5">
                <Mail className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-zinc-300 group-hover:text-[#2563EB] transition-colors leading-relaxed"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={generateWhatsAppInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.4)] hover:bg-[#1d4ed8] transition-colors"
                >
                  <img src="/whatsapp-icon.webp" alt="WhatsApp" className="h-5 w-5 object-contain" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-full border-t border-zinc-800/80 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-2">
          <div className="flex items-center gap-5 text-zinc-400">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-[#2563EB] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-[#2563EB] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="hover:text-[#2563EB] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#2563EB] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
          <p className="text-zinc-400 text-sm font-normal">
            &copy; 2026 {SITE_CONFIG.brandName}. All rights reserved. &bull;{" "}
            <a
              href="https://raushanmehta.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-[#2563EB] transition-colors"
            >
              Design by raushanmehta.in
            </a>
          </p>
        </div>

        <div className="w-full flex justify-center overflow-hidden pt-4 pb-2 relative select-none">
          <span className="font-black tracking-[0.08em] text-[56px] sm:text-[96px] md:text-[130px] lg:text-[160px] leading-none text-white/[0.04] uppercase whitespace-nowrap pointer-events-none drop-shadow-[0_0_20px_rgba(37,99,235,0.25)]">
            {SITE_CONFIG.brandName}
          </span>
        </div>
      </div>
    </footer>
  );
}
