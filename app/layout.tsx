import type { Metadata } from "next";
import { Poppins, Roboto } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/config";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} | Luxury Car Rental in Patna, Bihar – Chauffeur-Driven Fleet`,
    template: `%s | ${SITE_CONFIG.brandName} Patna, Bihar`,
  },
  description:
    "Premier chauffeur-driven luxury car rental in Patna, Bihar. Head Office in Patna serving all of Bihar. Book Mercedes-Benz, BMW, Audi, Toyota Fortuner, and Innova Crysta for weddings, corporate travel & airport transfers with instant WhatsApp confirmation.",
  keywords: [
    "Luxury Car Rental in Patna",
    "Car Rental in Bihar",
    "Wedding Car Rental Patna",
    "Chauffeur Driven Car Patna",
    "Mercedes Rental Patna",
    "BMW Rental Patna",
    "Fortuner Rental Patna",
    "Innova Crysta Rental Bihar",
    "Corporate Car Hire Patna",
    "Patna Airport Luxury Cab",
  ],
  openGraph: {
    title: `${SITE_CONFIG.brandName} | Luxury Car Rental in Patna, Bihar`,
    description:
      "Chauffeur-driven luxury car rental in Patna, Bihar. Book Mercedes-Benz, BMW, Audi, Fortuner & Innova Crysta.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${roboto.variable} font-sans h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#f4f4f2] text-[#1a1a1a] font-sans"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRental",
              name: SITE_CONFIG.brandName,
              description:
                "Premier chauffeur-driven luxury car rental service in Patna, Bihar.",
              telephone: SITE_CONFIG.phone,
              email: SITE_CONFIG.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: SITE_CONFIG.address,
                addressLocality: "Patna",
                addressRegion: "Bihar",
                addressCountry: "IN",
              },
              areaServed: ["Patna", "Bihar", "Gaya", "Muzaffarpur", "Bhagalpur"],
            }),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
