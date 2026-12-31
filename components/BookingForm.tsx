"use client";

import React, { useState, useMemo } from "react";
import {
  Calculator,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import carsData from "@/data/cars.json";
import { BookingFormData, Car, PricingMethod } from "@/types";
import { calculateBookingPrice } from "@/lib/pricing";
import { generateWhatsAppBookingUrl } from "@/lib/whatsapp";
import { submitBookingToGoogleSheets } from "@/lib/sheets";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const cars = carsData as Car[];

interface BookingFormProps {
  defaultCarSlug?: string;
}

export function BookingForm({ defaultCarSlug }: BookingFormProps) {
  const initialCar =
    cars.find((c) => c.slug === defaultCarSlug) || cars[0];

  const [form, setForm] = useState<BookingFormData>({
    bookingTitle: "",
    customerName: "",
    mobileNumber: "",
    whatsappNumber: "",
    email: "",
    selectedCarSlug: initialCar.slug,
    serviceCategory: "Corporate & Executive Travel",
    pricingMethod: "distance",
    pickupAddress: "",
    destinationAddress: "",
    pickupDate: "",
    pickupTime: "09:00",
    returnDate: "",
    returnTime: "21:00",
    totalDistance: 250,
    numberOfDays: 1,
    additionalCharges: 0,
    specialInstructions: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const selectedCar = useMemo(
    () => cars.find((c) => c.slug === form.selectedCarSlug) || cars[0],
    [form.selectedCarSlug]
  );

  const breakdown = useMemo(
    () =>
      calculateBookingPrice(
        selectedCar,
        form.pricingMethod,
        form.totalDistance,
        form.numberOfDays,
        form.additionalCharges
      ),
    [
      selectedCar,
      form.pricingMethod,
      form.totalDistance,
      form.numberOfDays,
      form.additionalCharges,
    ]
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "totalDistance" ||
        name === "numberOfDays" ||
        name === "additionalCharges"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      !form.bookingTitle.trim() ||
      !form.customerName.trim() ||
      !form.mobileNumber.trim() ||
      !form.whatsappNumber.trim() ||
      !form.email.trim() ||
      !form.pickupAddress.trim() ||
      !form.destinationAddress.trim() ||
      !form.pickupDate ||
      !form.returnDate
    ) {
      setError("Please fill in all required fields before proceeding.");
      return;
    }

    setSubmitting(true);
    const bookingId = `AUR-${Date.now().toString().slice(-6)}`;

    await submitBookingToGoogleSheets(form, selectedCar, breakdown, bookingId);

    const whatsappUrl = generateWhatsAppBookingUrl(
      form,
      selectedCar,
      breakdown,
      bookingId
    );
    setSubmittedId(bookingId);
    setSubmitting(false);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-8 rounded-2xl border border-[#e4e4e7] bg-white p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="border-b border-[#f4f4f2] pb-4">
          <h3 className="font-serif text-2xl font-bold text-[#1a1a1a]">
            Reserve Your Chauffeur
          </h3>
          <p className="text-sm text-neutral-500 mt-1">
            Instant fare calculation & direct WhatsApp concierge confirmation.
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {submittedId && (
          <div className="flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              Booking <strong>{submittedId}</strong> prepared! WhatsApp has been
              opened with your complete itinerary.
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Booking Title *
            </label>
            <input
              type="text"
              name="bookingTitle"
              value={form.bookingTitle}
              onChange={handleChange}
              placeholder="e.g., Delhi to Agra Executive Trip / Royal Wedding"
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Customer Name *
            </label>
            <input
              type="text"
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Mobile Number *
            </label>
            <input
              type="tel"
              name="mobileNumber"
              value={form.mobileNumber}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              WhatsApp Number *
            </label>
            <input
              type="tel"
              name="whatsappNumber"
              value={form.whatsappNumber}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Selected Car *
            </label>
            <select
              name="selectedCarSlug"
              value={form.selectedCarSlug}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
            >
              {cars.map((car) => (
                <option key={car.slug} value={car.slug}>
                  {car.name} ({car.category}) â€” â‚¹{car.perKmPrice}/km
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Service Category *
            </label>
            <select
              name="serviceCategory"
              value={form.serviceCategory}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
            >
              <option>Corporate & Executive Travel</option>
              <option>Royal Wedding & Event Fleets</option>
              <option>Airport & VIP Transfers</option>
              <option>Outstation & Luxury Tours</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Pricing Method *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(
                [
                  { value: "distance", label: "Per KM (Distance)" },
                  { value: "day", label: "Per Day (Flat)" },
                  { value: "local_package", label: "Local (8Hr/80KM)" },
                  { value: "wedding_package", label: "Wedding Package" },
                ] as { value: PricingMethod; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, pricingMethod: opt.value }))
                  }
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    form.pricingMethod === opt.value
                      ? "border-[#2563EB] bg-[#1a1a1a] text-[#2563EB]"
                      : "border-[#e4e4e7] bg-[#f4f4f2] text-neutral-700 hover:border-[#2563EB]/60"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Pickup Address *
            </label>
            <input
              type="text"
              name="pickupAddress"
              value={form.pickupAddress}
              onChange={handleChange}
              placeholder="Hotel, Airport Terminal, or Street Address"
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Destination Address *
            </label>
            <input
              type="text"
              name="destinationAddress"
              value={form.destinationAddress}
              onChange={handleChange}
              placeholder="Drop-off City or Venue"
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Pickup Date *
            </label>
            <input
              type="date"
              name="pickupDate"
              value={form.pickupDate}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Pickup Time *
            </label>
            <input
              type="time"
              name="pickupTime"
              value={form.pickupTime}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Return Date *
            </label>
            <input
              type="date"
              name="returnDate"
              value={form.returnDate}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Return Time *
            </label>
            <input
              type="time"
              name="returnTime"
              value={form.returnTime}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Total Distance (KM)
            </label>
            <input
              type="number"
              name="totalDistance"
              min={0}
              value={form.totalDistance}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Number of Days
            </label>
            <input
              type="number"
              name="numberOfDays"
              min={1}
              value={form.numberOfDays}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
              Special Instructions (Optional)
            </label>
            <textarea
              name="specialInstructions"
              rows={2}
              value={form.specialInstructions}
              onChange={handleChange}
              placeholder="Flight number, floral decor request, child seat, etc."
              className="w-full rounded-lg border border-[#e4e4e7] bg-[#f4f4f2] px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
            />
          </div>
        </div>

        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={submitting}
          className="w-full"
        >
          <img src="/whatsapp-icon.webp" alt="WhatsApp" className="h-5 w-5 object-contain" />
          {submitting
            ? "Preparing Booking..."
            : "Confirm & Send via WhatsApp"}
        </Button>
      </form>

      {/* Live Price Breakdown */}
      <div className="lg:col-span-4 space-y-6">
        <div className="rounded-2xl bg-[#1a1a1a] text-white p-6 sm:p-7 border border-[#2563EB]/30 shadow-xl sticky top-24">
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
            <Calculator className="h-5 w-5 text-[#2563EB]" />
            <h4 className="font-serif text-xl font-bold">Fare Breakdown</h4>
          </div>

          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between text-neutral-300">
              <span>Vehicle</span>
              <span className="font-semibold text-white">{selectedCar.name}</span>
            </div>
            <div className="flex justify-between text-neutral-300">
              <span>Pricing Method</span>
              <span className="text-[#2563EB] font-medium">
                {breakdown.methodLabel}
              </span>
            </div>
            <div className="flex justify-between text-neutral-300">
              <span>Base Fare</span>
              <span>{formatCurrency(breakdown.baseAmount)}</span>
            </div>
            <div className="flex justify-between text-neutral-300">
              <span>Driver Allowance</span>
              <span>{formatCurrency(breakdown.driverAllowanceTotal)}</span>
            </div>
          </div>

          <div className="mt-4 border-t border-white/10 pt-4 space-y-2.5">
            <div className="flex justify-between items-center text-base font-bold">
              <span>Total Estimated Fare</span>
              <span className="text-xl text-white">
                {formatCurrency(breakdown.totalAmount)}
              </span>
            </div>
            <div className="flex justify-between items-center rounded-lg bg-[#2563EB]/15 border border-[#2563EB]/40 px-3.5 py-2.5 text-sm">
              <span className="font-semibold text-[#2563EB]">
                10% Advance to Confirm
              </span>
              <span className="font-bold text-[#2563EB]">
                {formatCurrency(breakdown.advanceAmount)}
              </span>
            </div>
            <div className="flex justify-between text-xs text-neutral-400 px-1">
              <span>Remaining 90% Balance</span>
              <span>{formatCurrency(breakdown.remainingAmount)}</span>
            </div>
          </div>

          <div className="mt-5 rounded-lg bg-white/5 p-3.5 space-y-1.5">
            {breakdown.notes.map((note, idx) => (
              <p key={idx} className="text-xs text-neutral-400 leading-relaxed">
                â€¢ {note}
              </p>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-neutral-400">
            <ShieldCheck className="h-4 w-4 text-[#2563EB] shrink-0" />
            <span>Transparent billing. No hidden charges.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
