export type CarCategory =
  | "Economy"
  | "Sedan"
  | "SUV"
  | "Luxury Sedan"
  | "Premium SUV"
  | "Wedding Cars"
  | "VIP Cars";

export interface Car {
  id: string;
  slug: string;
  name: string;
  brand: string;
  model: string;
  category: CarCategory;
  images: string[];
  seatingCapacity: number;
  ac: boolean;
  transmission: "Automatic" | "Manual";
  fuelType: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  perKmPrice: number;
  perDayPrice: number;
  driverAllowance: number;
  minKmPerDay: number;
  localPackage8Hr80Km: number;
  weddingPackagePrice: number;
  featured?: boolean;
  description: string;
  features: string[];
  bookingConditions: string[];
  specs: {
    engine: string;
    luggage: string;
    mileage: string;
    color: string;
  };
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  iconName: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  comment: string;
  carRented: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: CarCategory | "All";
  image: string;
  caption: string;
}

export type PricingMethod =
  | "distance"
  | "day"
  | "local_package"
  | "wedding_package";

export interface BookingFormData {
  bookingTitle: string;
  customerName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  selectedCarSlug: string;
  serviceCategory: string;
  pricingMethod: PricingMethod;
  pickupAddress: string;
  destinationAddress: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  totalDistance: number;
  numberOfDays: number;
  additionalCharges: number;
  specialInstructions: string;
}

export interface PriceBreakdown {
  baseAmount: number;
  driverAllowanceTotal: number;
  additionalCharges: number;
  totalAmount: number;
  advanceAmount: number;
  remainingAmount: number;
  methodLabel: string;
  notes: string[];
}
