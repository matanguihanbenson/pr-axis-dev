import type { Metadata } from "next";

export const origin = "https://www.pr-axisdev.com";
export const brandName = "pr-axis";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = new URL(path, origin).href;
  const images = [
    {
      url: origin + "/axis-studio.png",
      width: 1200,
      height: 630,
      alt: "pr-axis. You bring the idea, we build it.",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: brandName,
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const studioSummary =
  "pr-axis builds custom websites, mobile apps and internal tools for service businesses. Explore our CRM for booking, customer records and follow-ups.";
export const organization = {
  "@type": "Organization",
  "@id": origin + "/#organization",
  name: brandName,
  alternateName: ["pr-axis dev", "Praxis", "Praxis Dev", "PR Axis"],
  url: origin + "/",
  logo: origin + "/apple-touch-icon.png",
  email: "hello@pr-axisdev.com",
  description: studioSummary,
};
export const website = {
  "@type": "WebSite",
  "@id": origin + "/#website",
  name: brandName,
  alternateName: "pr-axis dev",
  url: origin + "/",
  publisher: { "@id": organization["@id"] },
};
