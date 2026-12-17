import type { Metadata } from "next";
import { shareImage } from "@/lib/share-image";

export const metadata: Metadata = {
  title: "Broken Link Checker & Redirect Mapper",
  description: "Crawl sitemaps, find broken links, export to WP Redirection plugin.",
  alternates: { canonical: "/agents/link-checker" },
  openGraph: {
    type: "website",
    siteName: "WP Agent Suite",
    url: "/agents/link-checker",
    title: "Broken Link Checker & Redirect Mapper | WP Agent Suite",
    description: "Crawl sitemaps, find broken links, export to WP Redirection plugin.",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Broken Link Checker & Redirect Mapper | WP Agent Suite",
    description: "Crawl sitemaps, find broken links, export to WP Redirection plugin.",
    images: [shareImage],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
