import type { Metadata } from "next";
import { site } from "@/lib/site";
interface MetadataProps {
  title: string;
  description: string;
  url: string;
  image?: string;
  noIndex?: boolean;
}
export function constructMetadata({ title, description, url, image = "/opengraph-image", noIndex = false }: MetadataProps): Metadata {
  return {
    title, description,
    metadataBase: new URL(site.url),
    alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName: site.name, locale: "en_GB", type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: "Ovelah — job, quotation and invoice management for UK contractors" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
