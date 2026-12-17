import type { Metadata } from "next";
import { shareImage } from "@/lib/share-image";

export const metadata: Metadata = {
  title: "WordPress Plugin Recommender",
  description: "AI-curated plugin stacks for any business type.",
  alternates: { canonical: "/agents/plugin-recommender" },
  openGraph: {
    type: "website",
    siteName: "WP Agent Suite",
    url: "/agents/plugin-recommender",
    title: "WordPress Plugin Recommender | WP Agent Suite",
    description: "AI-curated plugin stacks for any business type.",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress Plugin Recommender | WP Agent Suite",
    description: "AI-curated plugin stacks for any business type.",
    images: [shareImage],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
