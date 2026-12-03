import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Previews stay out of search engines until NEXT_PUBLIC_ALLOW_INDEXING=true
// is set on the real domain (see README).
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: allow ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: "https://csclinicpharmacy.com.au/sitemap.xml",
  };
}
