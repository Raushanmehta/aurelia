import React from "react";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import policies from "@/data/policies.json";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for luxury car rental bookings.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#f4f4f2] min-h-screen">
      <PageBreadcrumb title="Terms & Conditions" />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        {policies.terms.map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[#e4e4e7] bg-white p-6 space-y-2"
          >
            <h2 className="font-serif text-xl font-bold text-[#1a1a1a]">
              {item.heading}
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {item.body}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
