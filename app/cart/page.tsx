import type { Metadata } from "next";
import PageHero from "@/components/Common/PageHero";
import CTA from "@/components/Home/CTA";
import CartView from "@/components/Cart/CartView";
import { absoluteUrl, siteConfig } from "@/lib/site";

const title = "Your Cart";
const description =
  "Review the custom packaging items in your cart, or request a quote for a tailored packaging run.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cart" },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: absoluteUrl("/cart"),
    type: "website",
    images: [{ url: siteConfig.ogImage, alt: `${title} - ${siteConfig.name}` }],
  },
};

export default function CartPage() {
  return (
    <main className="bg-background">
      <PageHero
        title="Your Cart"
        subtitle="Custom packaging is quoted per project, so most orders start with a quote rather than a cart checkout."
        crumbs={[{ label: "Cart" }]}
      />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
          <CartView />
        </div>
      </section>

      <CTA />
    </main>
  );
}
