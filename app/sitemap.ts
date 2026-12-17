import type { MetadataRoute } from "next";
import { origin } from "@/lib/site";
import { offerings } from "@/lib/offerings";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/product",
    "/services",
    ...offerings.map(({ slug }) => "/services/" + slug),
    "/resources",
    "/contact",
    "/privacy",
  ].map((path) => ({ url: origin + path }));
}
