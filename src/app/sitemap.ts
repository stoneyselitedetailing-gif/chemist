import type { MetadataRoute } from "next";
import { serviceDetails } from "@/content/serviceDetails";

export const dynamic = "force-static";

const base = "https://csclinicpharmacy.com.au";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "services", "vaccinations", "sleep-apnoea", "health-checks", "faqs", "about", "contact"];
  return [
    ...pages.map((p) => ({ url: `${base}/${p ? p + "/" : ""}`, priority: p ? 0.8 : 1 })),
    ...serviceDetails.map((d) => ({ url: `${base}/services/${d.id}/`, priority: 0.6 })),
  ];
}
