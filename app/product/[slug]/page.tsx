import type { Metadata } from "next";
import Feature from "@/components/Product/Feature";
import ProBanner from "@/components/Product/ProBanner";
import ProTabs from "@/components/Product/ProTabs";
import RelatedPRoducts from "@/components/Product/RelatedPRoducts";
import CTA from "@/components/Home/CTA";
import PackagingSteps from "@/components/Home/PackagingSteps";
import TrustedBrands from "@/components/Home/TrustedBrands";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@/lib/wordpress";
import { absoluteUrl, siteConfig } from "@/lib/site";
import BoxStyles from "@/components/Product/BoxStyles";
import ScrollContent from "@/components/Home/ScrollContent";
import OurProcess from "@/components/Category/OurProcess";
import CapabilitiesAndFaqSection from "@/components/Category/CapabilitiesAndFaqSection";
import CustomerReviews from "@/components/Home/CustomerReviews";
import BrandCtaBanner from "@/components/Category/BrandCtaBanner";
import QuoteForm from "@/components/Product/QuoteForm";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const title = product.name;
  const description = product.description;
  const url = absoluteUrl(`/product/${product.slug}`);
  const image = product.image || siteConfig.ogImage;

  return {
    title,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      type: "website",
      images: [{ url: image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [image],
    },
  };
}

function parsePrice(value: string): string | undefined {
  const match = value.replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
  return match?.[1];
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) return notFound();

  const url = absoluteUrl(`/product/${product.slug}`);
  const price = parsePrice(product.startingPrice);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl("/products") },
      { "@type": "ListItem", position: 3, name: product.name, item: url },
    ],
  };

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: Array.from(
        new Set([product.image, ...(product.gallery ?? [])].filter(Boolean)),
    ).map((image) => absoluteUrl(image)),
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    category: product.category,
    url,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "USD",
      ...(price ? { price } : {}),
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: siteConfig.name,
      },
    },
  };

  return (
    <main className="">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProBanner data={product} />
      <TrustedBrands />
      <ProTabs />
      <BoxStyles />
      <ScrollContent />
      <OurProcess />
      <CapabilitiesAndFaqSection />
      <CustomerReviews />
      <RelatedPRoducts slug={slug} />
      <BrandCtaBanner />    
    </main>
  );
}
