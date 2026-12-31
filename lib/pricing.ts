import { Car, PriceBreakdown, PricingMethod } from "@/types";

export function calculateBookingPrice(
  car: Car,
  method: PricingMethod,
  totalDistance: number,
  numberOfDays: number,
  additionalCharges: number = 0
): PriceBreakdown {
  const days = Math.max(1, Math.floor(numberOfDays || 1));
  const distance = Math.max(0, totalDistance || 0);
  const extras = Math.max(0, additionalCharges || 0);

  let baseAmount = 0;
  let driverAllowanceTotal = 0;
  let methodLabel = "";
  const notes: string[] = [];

  switch (method) {
    case "distance": {
      const minDistance = car.minKmPerDay * days;
      const chargeableKm = Math.max(distance, minDistance);
      baseAmount = chargeableKm * car.perKmPrice;
      driverAllowanceTotal = car.driverAllowance * days;
      methodLabel = "Distance-Based (Per KM)";
      notes.push(
        `Chargeable distance: ${chargeableKm} KM (min ${car.minKmPerDay} KM/day × ${days} day${days > 1 ? "s" : ""})`
      );
      notes.push(`Rate: ₹${car.perKmPrice}/KM + ₹${car.driverAllowance}/day driver allowance`);
      break;
    }
    case "day": {
      baseAmount = car.perDayPrice * days;
      driverAllowanceTotal = car.driverAllowance * days;
      methodLabel = "Day-Based (Per Day)";
      notes.push(`Rate: ₹${car.perDayPrice.toLocaleString("en-IN")}/day × ${days} day${days > 1 ? "s" : ""}`);
      notes.push(`Driver allowance: ₹${car.driverAllowance}/day`);
      break;
    }
    case "local_package": {
      baseAmount = car.localPackage8Hr80Km * days;
      driverAllowanceTotal = 0;
      methodLabel = "Local Package (8 Hr / 80 KM)";
      notes.push(
        `Includes 8 Hours / 80 KM per day (Driver allowance included)`
      );
      break;
    }
    case "wedding_package": {
      baseAmount = car.weddingPackagePrice * days;
      driverAllowanceTotal = 0;
      methodLabel = "Wedding & Event Package";
      notes.push(`Includes 8 Hours / 80 KM & uniformed VIP chauffeur`);
      break;
    }
  }

  const totalAmount = baseAmount + driverAllowanceTotal + extras;
  const advanceAmount = Math.round(totalAmount * 0.1);
  const remainingAmount = totalAmount - advanceAmount;

  return {
    baseAmount,
    driverAllowanceTotal,
    additionalCharges: extras,
    totalAmount,
    advanceAmount,
    remainingAmount,
    methodLabel,
    notes,
  };
}
