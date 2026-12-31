import { BookingFormData, Car, PriceBreakdown } from "@/types";
import { SITE_CONFIG } from "./config";
import { formatCurrency } from "./utils";

export function generateWhatsAppBookingUrl(
  form: BookingFormData,
  car: Car,
  breakdown: PriceBreakdown,
  bookingId: string
): string {
  const lines = [
    `*NEW LUXURY CAR BOOKING - ${SITE_CONFIG.brandName.toUpperCase()}*`,
    `Booking ID: ${bookingId}`,
    `--------------------------------`,
    `*Booking Title:* ${form.bookingTitle}`,
    `*Customer:* ${form.customerName}`,
    `*Mobile:* ${form.mobileNumber}`,
    `*WhatsApp:* ${form.whatsappNumber}`,
    `*Email:* ${form.email}`,
    `--------------------------------`,
    `*Selected Car:* ${car.name} (${car.category})`,
    `*Service Category:* ${form.serviceCategory}`,
    `*Pricing Method:* ${breakdown.methodLabel}`,
    `*Pickup:* ${form.pickupAddress}`,
    `*Destination:* ${form.destinationAddress}`,
    `*Pickup Date & Time:* ${form.pickupDate} at ${form.pickupTime}`,
    `*Return Date & Time:* ${form.returnDate} at ${form.returnTime}`,
    `*Distance:* ${form.totalDistance} KM | *Days:* ${form.numberOfDays}`,
    `--------------------------------`,
    `*Total Amount:* ${formatCurrency(breakdown.totalAmount)}`,
    `*10% Advance Payable:* ${formatCurrency(breakdown.advanceAmount)}`,
    `*Remaining 90% Balance:* ${formatCurrency(breakdown.remainingAmount)}`,
  ];

  if (form.specialInstructions.trim()) {
    lines.push(`*Special Instructions:* ${form.specialInstructions.trim()}`);
  }

  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

export function generateWhatsAppInquiryUrl(carName?: string): string {
  const text = carName
    ? `Hello ${SITE_CONFIG.brandName}, I would like to inquire about booking the ${carName}.`
    : `Hello ${SITE_CONFIG.brandName}, I would like to inquire about your luxury car rental services.`;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
