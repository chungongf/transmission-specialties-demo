import type { Metadata } from "next";
import { withBasePath } from "@/lib/base-path";
import { SITE } from "@/lib/site";

const ogImage = `${SITE.siteUrl}images/og-preview.webp`;

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE.siteUrl}${path.replace(/^\//, "")}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "Independent website demonstration concept for Transmission Specialties & Auto Repair in Sanford, FL",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    icons: {
      icon: withBasePath("/favicon.svg"),
    },
  };
}
