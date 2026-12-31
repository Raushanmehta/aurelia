"use client";

import React, { useState } from "react";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { generateWhatsAppInquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello ${SITE_CONFIG.brandName},%0A*Name:* ${encodeURIComponent(
      name
    )}%0A*Phone:* ${encodeURIComponent(
      phone
    )}%0A*Inquiry:* ${encodeURIComponent(message)}`;
    window.open(
      `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="bg-[#f4f4f2] min-h-screen">
      <PageBreadcrumb title="Contact Us" />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a]">
              Get in Touch
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base">
              Our dispatch and concierge desk operates 24/7 for immediate
              reservations, corporate accounts, and wedding fleet consultations.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#e4e4e7] bg-white p-4">
                <Phone className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase text-neutral-500">
                    Phone
                  </p>
                  <p className="font-medium text-[#1a1a1a]">{SITE_CONFIG.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#e4e4e7] bg-white p-4">
                <Mail className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase text-neutral-500">
                    Email
                  </p>
                  <p className="font-medium text-[#1a1a1a]">{SITE_CONFIG.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#e4e4e7] bg-white p-4">
                <MapPin className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase text-neutral-500">
                    Headquarters
                  </p>
                  <p className="font-medium text-[#1a1a1a]">{SITE_CONFIG.address}</p>
                </div>
              </div>
            </div>

            <a
              href={generateWhatsAppInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button variant="gold" size="lg">
                <MessageCircle className="h-5 w-5" />
                Chat Directly on WhatsApp
              </Button>
            </a>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleContactSubmit}
            className="rounded-2xl border border-[#e4e4e7] bg-white p-6 sm:p-8 shadow-sm space-y-4"
          >
            <h3 className="font-serif text-2xl font-bold text-[#1a1a1a]">
              Send an Inquiry
            </h3>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                Message *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your travel dates, car preference, or event..."
                className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <Button type="submit" variant="default" size="lg" className="w-full">
              <Send className="h-4 w-4" />
              Send via WhatsApp
            </Button>
          </form>
        </div>

        {/* Google Maps Embed */}
        <div className="overflow-hidden rounded-2xl border border-[#e4e4e7] h-80 sm:h-96 bg-neutral-200">
          <iframe
            src={SITE_CONFIG.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location Map"
          />
        </div>
      </section>
    </div>
  );
}
