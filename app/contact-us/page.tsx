import type { Metadata } from "next";
import PageHero from "@/components/Common/PageHero";
import ContactForm from "@/components/Contact/ContactForm";
import ContactInfo from "@/components/Contact/ContactInfo";
import CTA from "@/components/Home/CTA";
import Faqs from "@/components/Home/Faqs";
import { absoluteUrl, siteConfig } from "@/lib/site";

const title = "Contact Us";
const description =
  "Contact Custom Setup Boxes for custom printed packaging. Call (555) 555-0100, email sales@customsetupboxes.com, or request a quote for mailer boxes, corrugated boxes, rigid boxes and more.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact-us" },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: absoluteUrl("/contact-us"),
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

export default function ContactUsPage() {
  return (
    <main className="bg-background">
      <PageHero
        title="Contact Us"
        subtitle="Have a packaging idea, an artwork file or an order to discuss? Our packaging specialists are ready to help you choose the right box style, material and finishing for your brand. Send us a message and we will get back to you within one business day."
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="pb-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 gap-8 px-5 sm:px-10 lg:grid-cols-2">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>

      <div className="bg-white">
        <Faqs />
      </div>

      <CTA />
    </main>
  );
}
