import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://panvitalabs.com/sitemap.xml",
    host: "https://panvitalabs.com",
  };
}
