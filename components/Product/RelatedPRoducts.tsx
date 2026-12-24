import ProductCarousel from "./ProductCarousel";
import { getRelatedProducts } from "@/lib/wordpress";

type Props = {
    slug?: string;
    limit?: number;
};

export default async function RelatedProducts({
    slug = "",
    limit = 8,
}: Props) {
    const relatedProducts = await getRelatedProducts(slug, limit);

    return (
        <section className="pt-8 pb-16 bg-[#f7f7f5]">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-4 mb-7">
                    <div>
                        <h2 className="text-2xl sm:text-[34px] font-bold leading-tight text-[#e87a74] mb-2">
                            Explore more custom packaging
                        </h2>
                        <p className="text-sm sm:text-[15px] font-normal text-[#4a4a4a]">
                            Discover more custom boxes and packaging styles tailored to your products, branding and presentation needs.
                        </p>
                    </div>

                    {/* Top-Right Circular Arrows container */}
                    <div className="related-arrows hidden sm:flex items-center gap-2.5 flex-shrink-0 mt-1" />
                </div>

                {/* Product Carousel */}
                <ProductCarousel items={relatedProducts} />
            </div>
        </section>
    );
}
