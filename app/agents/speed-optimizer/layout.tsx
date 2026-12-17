import type { Metadata } from "next";
import { shareImage } from "@/lib/share-image";

export const metadata: Metadata = {
  title: "Site Speed Optimizer Agent",
  description: "Diagnose and fix Core Web Vitals for WordPress sites.",
  alternates: { canonical: "/agents/speed-optimizer" },
  openGraph: {
    type: "website",
    siteName: "WP Agent Suite",
    url: "/agents/speed-optimizer",
    title: "Site Speed Optimizer Agent | WP Agent Suite",
    description: "Diagnose and fix Core Web Vitals for WordPress sites.",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Site Speed Optimizer Agent | WP Agent Suite",
    description: "Diagnose and fix Core Web Vitals for WordPress sites.",
    images: [shareImage],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
