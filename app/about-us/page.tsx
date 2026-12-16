import type { Metadata } from "next";
import AboutHero from "@/components/About/AboutHero";
import AboutStory from "@/components/About/AboutStory";
import AboutValues from "@/components/About/AboutValues";
import CTA from "@/components/Home/CTA";
import CustomerReviews from "@/components/Home/CustomerReviews";
import PackagingSteps from "@/components/Home/PackagingSteps";
import TrustedBrands from "@/components/Home/TrustedBrands";
import { absoluteUrl, siteConfig } from "@/lib/site";

const title = "About Us";
const description =
  "Learn how Custom Setup Boxes helps USA brands launch with custom printed mailer boxes, corrugated boxes, rigid boxes and folding cartons, backed by free design support and quick turnarounds.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about-us" },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: absoluteUrl("/about-us"),
    type: "website",
    images: [{ url: siteConfig.ogImage, alt: `${title} - ${siteConfig.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.name}`,
    description,
    images: [siteConfig.ogImage],
  },
};

export default function AboutUsPage() {
  return (
    <main className="bg-background">
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <PackagingSteps />
      <TrustedBrands />
      <CustomerReviews />
      <CTA />
    </main>
  );
}
