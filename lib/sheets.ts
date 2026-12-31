import { BookingFormData, Car, PriceBreakdown } from "@/types";
import { SITE_CONFIG } from "./config";

export async function submitBookingToGoogleSheets(
  form: BookingFormData,
  car: Car,
  breakdown: PriceBreakdown,
  bookingId: string
): Promise<{ sent: boolean; skipped?: boolean }> {
  if (!SITE_CONFIG.googleScriptUrl) {
    return { sent: false, skipped: true };
  }

  const payload = {
    bookingId,
    bookingDate: new Date().toISOString(),
    customerName: form.customerName,
    mobile: form.mobileNumber,
    whatsapp: form.whatsappNumber,
    email: form.email,
    bookingTitle: form.bookingTitle,
    category: form.serviceCategory,
    carName: car.name,
    pickupAddress: form.pickupAddress,
    destinationAddress: form.destinationAddress,
    pickupDate: form.pickupDate,
    pickupTime: form.pickupTime,
    returnDate: form.returnDate,
    returnTime: form.returnTime,
    distance: form.totalDistance,
    days: form.numberOfDays,
    totalAmount: breakdown.totalAmount,
    advanceAmount: breakdown.advanceAmount,
    remainingAmount: breakdown.remainingAmount,
    bookingStatus: "Pending 10% Advance",
  };

  try {
    await fetch(SITE_CONFIG.googleScriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    return { sent: true };
  } catch (error) {
    console.error("Google Sheets submission error:", error);
    return { sent: false };
  }
}
