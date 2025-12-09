import "@/app/globals.css";
import AppProviders from "@/shared/providers/AppProviders";
import { organizationJsonLd, siteMetadata } from "@/shared/config/seo";
import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: `${siteMetadata.name} | ${siteMetadata.tagline}`,
    template: `%s | ${siteMetadata.name}`,
  },
  description: siteMetadata.description,
  applicationName: siteMetadata.name,
  authors: [{ name: siteMetadata.legalName }],
  publisher: siteMetadata.legalName,
  alternates: {
    canonical: siteMetadata.siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.name,
    title: `${siteMetadata.name} | ${siteMetadata.tagline}`,
    description: siteMetadata.description,
    images: [
      {
        url: `${siteMetadata.siteUrl}/globe.svg`,
        width: 1200,
        height: 630,
        alt: `${siteMetadata.name} brand graphic`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteMetadata.name} | ${siteMetadata.tagline}`,
    description: siteMetadata.description,
    creator: siteMetadata.name,
    images: [`${siteMetadata.siteUrl}/globe.svg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <AppProviders>
          {children}
        </AppProviders>
        <Script id="organization-schema" type="application/ld+json">
          {JSON.stringify(organizationJsonLd)}
        </Script>
      </body>
    </html>
  );
}
