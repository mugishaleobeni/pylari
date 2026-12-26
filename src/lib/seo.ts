export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://pylarix.com";

export const SITE_NAME = "Pylarix";
export const GOOGLE_SITE_VERIFICATION =
  "VA6tmmfVuhlZRG5DSsD79mX0UHsUzBEm8h1oqPaU8yc";

export const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "Pylarix",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  slogan: "Beyond Technology. Solution Matters.",
  description:
    "Pylarix is a software engineering, AI, web, mobile, and desktop application development company based in Kigali, Rwanda, serving businesses across Rwanda and international clients remotely.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kigali",
    addressCountry: "RW",
  },
  areaServed: [
    { "@type": "Country", name: "Rwanda" },
    { "@type": "Place", name: "Worldwide" },
  ],
  founders: [
    { "@type": "Person", name: "Mugisha Leobeni" },
    { "@type": "Person", name: "Nishimwe Samuel Kleber" },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+250781963981",
      contactType: "sales",
      availableLanguage: ["en"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+250787101254",
      contactType: "customer support",
      availableLanguage: ["en"],
    },
  ],
};
