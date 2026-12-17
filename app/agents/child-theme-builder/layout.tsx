import type { Metadata } from "next";
import { shareImage } from "@/lib/share-image";

export const metadata: Metadata = {
  title: "Child Theme & CSS Snippet Agent",
  description: "Generate custom CSS and child theme code on demand.",
  alternates: { canonical: "/agents/child-theme-builder" },
  openGraph: {
    type: "website",
    siteName: "WP Agent Suite",
    url: "/agents/child-theme-builder",
    title: "Child Theme & CSS Snippet Agent | WP Agent Suite",
    description: "Generate custom CSS and child theme code on demand.",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Child Theme & CSS Snippet Agent | WP Agent Suite",
    description: "Generate custom CSS and child theme code on demand.",
    images: [shareImage],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
