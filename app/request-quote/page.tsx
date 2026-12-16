import type { Metadata } from "next";
import QuoteHero from "@/components/Quote/QuoteHero";
import QuoteForm from "@/components/Home/QuoteForm";
import CTA from "@/components/Home/CTA";
import { absoluteUrl, siteConfig } from "@/lib/site";

const title = "Request a Quote";
const description =
  "Request a free quote for custom mailer boxes, corrugated boxes, rigid boxes and folding cartons. Share your size, quantity and artwork and get pricing from our packaging experts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/request-quote" },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: absoluteUrl("/request-quote"),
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

export default function RequestQuotePage() {
  return (
    <main className="bg-background">
      <QuoteHero />
      <QuoteForm />
      <CTA />
    </main>
  );
}
