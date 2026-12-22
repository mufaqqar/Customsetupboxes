import type { Metadata } from "next";
import Banner from "@/components/Home/Banner";
import BlogSection from "@/components/Home/BlogSection";
import CTA from "@/components/Home/CTA";
import CustomerReviews from "@/components/Home/CustomerReviews";
import CustomIndustry from "@/components/Home/CustomIndustry";
import Faqs from "@/components/Home/Faqs";
import FeaturedProducts from "@/components/Home/FeaturedProducts";
import FinishingOptions from "@/components/Home/FinishingOptions";
import IndustrySlider from "@/components/Home/IndustrySlider";
import OurProcess from "@/components/Home/OurProcess";
import PackagingCustomizer from "@/components/Home/PackagingCustomizer";
import PackagingGallery from "@/components/Home/PackagingGallery";
import PackagingSteps from "@/components/Home/PackagingSteps";
import QuoteForm from "@/components/Home/QuoteForm";
import ScrollContent from "@/components/Home/ScrollContent";
import Sustainable from "@/components/Home/Sustainable";
import TrustedBrands from "@/components/Home/TrustedBrands";
import WhoWeAre from "@/components/Home/WhoWeAre";
import { getBlogPosts, getProducts } from "@/lib/wordpress";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom Printed Boxes & Packaging Solutions in USA",
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Custom Printed Boxes & Packaging Solutions in USA | Custom Setup Boxes",
    description: siteConfig.description,
    url: absoluteUrl("/"),
    type: "website",
    images: [{ url: siteConfig.ogImage, alt: "Custom printed boxes by Custom Setup Boxes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Printed Boxes & Packaging Solutions in USA | Custom Setup Boxes",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

export default async function Home() {
  const products = await getProducts();
  const posts = (await getBlogPosts()).slice(0, 3).map((post) => ({
    slug: post.slug,
    title: post.title,
    image: post.image,
  }));

  return (
    <main>
      <Banner />
      <TrustedBrands />
      <CustomIndustry />
      <IndustrySlider />
      <WhoWeAre />
      <FeaturedProducts items={products} />
      <Sustainable />
      <OurProcess />
      <FinishingOptions />
      <PackagingSteps />
      {/* <PackagingCustomizer /> */}
      <QuoteForm />
      <PackagingGallery />
      <ScrollContent />
      {/* <Faqs /> */}
      <CustomerReviews />
      <BlogSection posts={posts} />
      <CTA />
    </main>
  );
}
