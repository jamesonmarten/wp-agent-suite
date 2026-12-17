import type { Metadata } from "next";
import { shareImage } from "@/lib/share-image";

export const metadata: Metadata = {
  title: "Monthly Maintenance Report Agent",
  description: "Auto-generate branded client reports in seconds.",
  alternates: { canonical: "/agents/maintenance-report" },
  openGraph: {
    type: "website",
    siteName: "WP Agent Suite",
    url: "/agents/maintenance-report",
    title: "Monthly Maintenance Report Agent | WP Agent Suite",
    description: "Auto-generate branded client reports in seconds.",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Monthly Maintenance Report Agent | WP Agent Suite",
    description: "Auto-generate branded client reports in seconds.",
    images: [shareImage],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
