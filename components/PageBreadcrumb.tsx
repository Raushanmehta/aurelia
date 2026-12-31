import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface PageBreadcrumbProps {
  title: string;
}

export function PageBreadcrumb({ title }: PageBreadcrumbProps) {
  return (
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
          <span className="text-[#2563EB]">{title}</span>
        </nav>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
          {title}
          <span className="text-[#2563EB]">*</span>
        </h1>
      </div>
    </section>
  );
}
