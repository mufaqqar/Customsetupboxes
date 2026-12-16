export const siteConfig = {
  name: "Custom Setup Boxes",
  legalName: "Custom Setup Boxes",
  url: "https://www.customsetupboxes.com",
  domain: "customsetupboxes.com",
  title: "Custom Setup Boxes",
  description:
    "Custom Setup Boxes delivers premium custom printed boxes and packaging solutions across the USA. Get custom mailer boxes, corrugated boxes, rigid boxes, folding cartons and more with free design support and fast turnaround.",
  locale: "en_US",
  email: "sales@customsetupboxes.com",
  phone: "(555) 555-0100",
  phoneHref: "tel:+15555550100",
  address: {
    streetAddress: "500 W 2nd Street",
    addressLocality: "Austin",
    addressRegion: "TX",
    postalCode: "78701",
    addressCountry: "US",
  },
  // Used for social/profile references when available. Keep empty to avoid fake links.
  socialLinks: [] as string[],
  ogImage: "/images/banner.png",
} as const;

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, siteConfig.url).toString();
}
