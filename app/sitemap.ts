import type { MetadataRoute } from "next";
import carsData from "@/data/cars.json";
import { Car } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://aureliachauffeur.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/cars",
    "/services",
    "/about",
    "/gallery",
    "/faqs",
    "/contact",
    "/terms-and-conditions",
    "/privacy-policy",
    "/cancellation-refund-policy",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "" || route === "/cars" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route === "/cars" ? 0.9 : 0.7,
  }));

  const cars = carsData as Car[];
  const carEntries: MetadataRoute.Sitemap = cars.map((car) => ({
    url: `${BASE_URL}/cars/${car.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...carEntries];
}
