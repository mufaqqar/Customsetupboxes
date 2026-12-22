import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/Products";

const FeaturedProducts = ({ items = [] }: { items?: Product[] }) => {
    // 5-column grid as shown in the image (displaying 10 items for 2 rows)
    const visibleItems = items.slice(0, 10);

    return (
        <section className="py-12 md:py-16">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
                {/* Top Left-Aligned Header Section */}
                <div className="mb-10">
                    <h2 className="mb-3 text-[26px] leading-tight font-extrabold tracking-tight text-primary sm:text-[32px]">
                        We Are Your Best Solution for{" "}
                        <span className="text-RC_Green">
                            Custom Candle Boxes
                        </span>
                    </h2>

                    <p className="max-w-[1280px] text-[14.5px] leading-[1.7] text-desc sm:text-[16px]">
                        From candle dust covers to candle jars, we create a wide range of
                        candle packaging options. Our expert team will help you select the
                        right style that suits your brand&apos;s needs. And we&apos;re
                        committed to turning your candle packaging ideas into reality.
                    </p>
                </div>

                {/* Right-Aligned "Browse more styles +" Link */}
                <div className="mb-6 flex justify-end">
                    <Link
                        href="/products"
                        className="text-sm font-semibold text-RC_Green transition hover:text-prim_hovr sm:text-[15px]"
                    >
                        Browse more styles +
                    </Link>
                </div>

                {/* 5-Column Product Grid */}
                <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {visibleItems.map((product) => (
                        <Link
                            key={product.slug}
                            href={`/product/${product.slug}`}
                            className="group flex flex-col items-center"
                        >
                            {/* Rounded Square Image Container */}
                            <div className="relative aspect-square w-full overflow-hidden rounded-[18px] bg-[#f5f5f5] shadow-sm transition group-hover:shadow-md">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Centered Bold Product Label */}
                            <h3 className="mt-3 text-center text-[14.5px] font-bold text-primary transition group-hover:text-RC_Green sm:text-[15.5px]">
                                {product.name}
                            </h3>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;