import { Suspense } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/Common/PageHero";
import CTA from "@/components/Home/CTA";
import ThankYouDetails from "@/components/Quote/ThankYouDetails";
import { absoluteUrl, siteConfig } from "@/lib/site";

const title = "Thank You";
const description =
  "Thank you for requesting a custom packaging quote. Our team has received your details and will respond shortly.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/thank-you" },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: absoluteUrl("/thank-you"),
    type: "website",
    images: [{ url: siteConfig.ogImage, alt: `${title} - ${siteConfig.name}` }],
  },
};

type ThankYouPageProps = {
  searchParams: Promise<{
    name?: string | string[];
    reference?: string | string[];
  }>;
};

export default function ThankYouPage({ searchParams }: ThankYouPageProps) {
  return (
    <main className="bg-background">
      <PageHero
        title="Thank You"
        subtitle="Your quote request is on its way to our packaging specialists."
        crumbs={[{ label: "Thank You" }]}
      />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
          <Suspense fallback={null}>
            <ThankYouDetails searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      <CTA />
    </main>
  );
}
