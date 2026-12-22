import type { Metadata } from "next";
import CategoryHero from "@/components/Category/CategoryHero";
import FeaturedProducts from "@/components/Home/FeaturedProducts";
import TrustedBrands from "@/components/Home/TrustedBrands";
import { notFound } from "next/navigation";
import { getCategoryPage, getCategories } from "@/lib/wordpress";
import { absoluteUrl, siteConfig } from "@/lib/site";
import EverythingAboutSection from "@/components/Category/EverythingAboutSection";
import CapabilitiesAndFaqSection from "@/components/Category/CapabilitiesAndFaqSection";
import OurProcess from "@/components/Category/OurProcess";
import CustomerReviews from "@/components/Home/CustomerReviews";
import BrandCtaBanner from "@/components/Category/BrandCtaBanner";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    const categories = await getCategories();
    return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const result = await getCategoryPage(slug);

    if (!result) {
        return { title: "Category Not Found" };
    }

    const { category } = result;
    const title = category.name;
    const description = category.description;
    const url = absoluteUrl(`/category/${category.slug}`);

    return {
        title,
        description,
        alternates: { canonical: `/category/${category.slug}` },
        openGraph: {
            title: `${title} | ${siteConfig.name}`,
            description,
            url,
            type: "website",
            images: category.image ? [{ url: category.image, alt: category.name }] : [{ url: siteConfig.ogImage }],
        },
        twitter: {
            card: "summary_large_image",
            title: `${title} | ${siteConfig.name}`,
            description,
            images: [category.image || siteConfig.ogImage],
        },
    };
}

export default async function CategoryPage({ params }: Props) {
    const { slug } = await params;
    const result = await getCategoryPage(slug);

    if (!result) return notFound();

    const { category, products } = result;
    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
            { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl("/products") },
            { "@type": "ListItem", position: 3, name: category.name, item: absoluteUrl(`/category/${category.slug}`) },
        ],
    };

    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <CategoryHero category={category} />
            <TrustedBrands />
            <FeaturedProducts items={products} />
            <EverythingAboutSection />
            <CapabilitiesAndFaqSection />
            <OurProcess />
            <CustomerReviews />
            <BrandCtaBanner />
        </main>
    );
}
