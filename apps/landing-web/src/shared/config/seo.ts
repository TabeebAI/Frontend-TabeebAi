export const siteMetadata = {
  name: "Your Brand Name",
  legalName: "Your Legal Company Name",
  tagline: "Your main tagline goes here",
  description:
    "Short description of what your product/platform does for humans.",
  siteUrl: "https://your-domain.com",
  keywords: [
    "keyword one",
    "keyword two",
    "keyword three",
    "more keywords",
  ],
} as const;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteMetadata.legalName,
  url: siteMetadata.siteUrl,
  legalName: siteMetadata.legalName,
  sameAs: [
    "https://www.facebook.com/your-page",
    "https://www.linkedin.com/company/your-company",
    "https://x.com/your-handle",
  ].filter(Boolean),
  logo: `${siteMetadata.siteUrl}/logo.png`,
} as const;
