import type { Metadata, Viewport } from "next";
import "./globals.css";
import { atkinson, bricolage } from "./fonts";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { MapBand } from "@/components/MapBand";
import { pharmacy } from "@/content/site";

const siteUrl = "https://csclinicpharmacy.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "./" },
  title: {
    default: `${pharmacy.name} | Success WA`,
    template: `%s | ${pharmacy.name}`,
  },
  description:
    "Family-owned pharmacy inside the Cockburn Health & Community Facility in Success, WA. Scripts, vaccinations, sleep apnoea testing and CPAP care. Open 8am to 8pm weekdays.",
  // Keep previews out of Google until the pharmacy approves the new site.
  // Set NEXT_PUBLIC_ALLOW_INDEXING=true on the real domain to allow indexing.
  robots:
    process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: pharmacy.name,
    images: ["/images/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#005792",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  name: pharmacy.name,
  url: siteUrl,
  telephone: "+61 8 9414 3851",
  faxNumber: "+61 8 9414 3061",
  email: pharmacy.email,
  image: `${siteUrl}/images/og.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${pharmacy.unit}, ${pharmacy.street}`,
    addressLocality: pharmacy.suburb,
    addressRegion: pharmacy.state,
    postalCode: pharmacy.postcode,
    addressCountry: "AU",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "20:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "17:00" },
  ],
  sameAs: [pharmacy.facebook, pharmacy.instagram, pharmacy.twitter],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${atkinson.variable} ${bricolage.variable}`}>
      <body className="pb-16 sm:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main id="main">{children}</main>
        <MapBand />
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
