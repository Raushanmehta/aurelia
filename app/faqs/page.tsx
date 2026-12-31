"use client";

import React, { useState } from "react";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { ChevronDown } from "lucide-react";
import faqsData from "@/data/faqs.json";
import { FAQ } from "@/types";

const faqs = faqsData as FAQ[];

export default function FAQsPage() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="bg-[#f4f4f2] min-h-screen">
      <PageBreadcrumb title="FAQs" />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-4">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="rounded-xl border border-[#e4e4e7] bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="flex w-full items-center justify-between p-5 text-left cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {faq.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#1a1a1a] mt-0.5">
                    {faq.question}
                  </h3>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-[#2563EB] transition-transform duration-200 shrink-0 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#f4f4f2] px-5 py-4 text-sm text-neutral-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
