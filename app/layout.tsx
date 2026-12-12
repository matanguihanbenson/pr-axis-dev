import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AskMarcus } from "@/components/ask-marcus";

import "./globals.css";
import "./landing.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const title = "pr-axis dev | Software and Automation Studio";
const description =
  "pr-axis dev builds focused software and automation for service businesses, starting with a niche CRM for inquiries, bookings, messages, and follow-ups.";

const shareImage = {
  url: "https://pr-axisdev.com/axis-studio.png",
  width: 1200,
  height: 630,
  alt: "pr-axis dev. You bring the idea, we build it.",
};
export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://pr-axisdev.com/",
  },
  openGraph: {
    type: "website",
    images: [shareImage],
    siteName: "pr-axis dev",
    title,
    description,
    url: "https://pr-axisdev.com/",
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage],
    title,
    description,
  },
  icons: {
    icon: {
      url: "/favicon.ico",
      type: "image/x-icon",
      sizes: "16x16 24x24 32x32 48x48 64x64 128x128 256x256",
    },
    apple: {
      url: "/apple-touch-icon.png",
      type: "image/png",
      sizes: "180x180",
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "pr-axis dev",
  logo: "https://pr-axisdev.com/apple-touch-icon.png",
  url: "https://pr-axisdev.com/",
  description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body data-astryx-theme="pr-axis-dark" data-theme="dark">
        {children}
        <AskMarcus />
        <Analytics />
        <SpeedInsights />
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zjlfzlzktp");`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </body>
    </html>
  );
}
