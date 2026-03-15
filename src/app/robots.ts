import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://bevansatria.my.id/sitemap.xml",
    host: "https://bevansatria.my.id",
  };
}
