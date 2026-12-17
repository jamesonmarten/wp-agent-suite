import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://wp.devcabin.tech";
const SITE_TITLE = "WP Agent Suite — Dev Cabin Technologies";
const SITE_DESCRIPTION = "6 AI agents built for WordPress professionals.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | WP Agent Suite",
  },
  description: SITE_DESCRIPTION,
  applicationName: "WP Agent Suite",
  publisher: "Dev Cabin Technologies",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "WP Agent Suite",
    locale: "en_US",
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "WP Agent Suite",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  image: `${SITE_URL}/opengraph-image.png`,
  publisher: {
    "@type": "Organization",
    name: "Dev Cabin Technologies",
    url: "https://devcabin.tech",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
