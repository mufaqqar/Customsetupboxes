"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
    FiAward,
    FiPackage,
    FiUsers,
    FiCheckCircle,
} from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useCallback, useEffect, useState } from "react";

// Your content data
const reviews = [
    {
        company: "Aurelia Beauty",
        subtitle: "Cosmetics Brand",
        category: "Custom Product Boxes",
        initials: "AB",
        color: "#51409b",
        review:
            "The printed cartons matched our brand colours closely and the finish feels far more premium than we expected.",
        reviewer: "Hannah P.",
        position: "View Project",
    },
    {
        company: "Verdant Skin",
        subtitle: "Skincare Brand",
        category: "Custom Product Boxes",
        initials: "VS",
        color: "#47713b",
        review:
            "Clear communication from the first proof to delivery. The team flagged a sizing issue early and fixed it before production.",
        reviewer: "Maya L.",
        position: "View Project",
    },
    {
        company: "Crumb & Co.",
        subtitle: "Food Brand",
        category: "Custom Shipping Boxes",
        initials: "CC",
        color: "#aa7950",
        review:
            "Our mailers held up well in transit and the inserts kept everything in place. Reordering was straightforward too.",
        reviewer: "Daniel K.",
        position: "View Project",
    },
    {
        company: "North Trail",
        subtitle: "Outdoor Brand",
        category: "Custom Retail Boxes",
        initials: "NT",
        color: "#2f5d62",
        review:
            "We needed a sturdier retail carton for a heavier product. The recommendation worked and the samples arrived quickly.",
        reviewer: "Priya S.",
        position: "View Project",
    },
];

const stats = [
    { icon: FiUsers, value: "10,000+", label: "Happy Customers" },
    { icon: FiPackage, value: "1M+", label: "Orders Delivered" },
    { icon: FiAward, value: "4.9/5", label: "Average Rating" },
    { icon: FiCheckCircle, value: "99%", label: "Satisfaction Rate" },
];

export default function CustomerReviews() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
    });
    const [activeIndex, setActiveIndex] = useState(0);

    const goNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
    const goPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        const handler = (api: any) => setActiveIndex(api.selectedScrollSnap());
        emblaApi.on("select", handler);
        return () => {
            emblaApi.off("select", handler);
        };
    }, [emblaApi]);

    return (
        <section className="w-full bg-[#fcfcfc] py-16">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-10">

                {/* HEADER */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-[40px] font-bold text-primary mb-3">
                        What our <span className="text-RC_Green">customers say</span>
                    </h2>
                    <p className="text-desc text-base md:text-lg max-w-2xl mx-auto">
                        Genuine feedback from businesses across the US, verified on Trustpilot.
                    </p>
                </div>

                {/* STATISTICS ROW (Top) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    {stats.map(({ icon: Icon, value, label }, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fdf1f1]">
                                <Icon size={24} className="text-[#f4a261]" />
                            </div>
                            <div>
                                <p className="text-lg font-bold text-primary leading-tight">
                                    {value}
                                </p>
                                <p className="text-sm text-desc">
                                    {label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* REVIEW CAROUSEL */}
                <div className="relative pb-12">
                    <div ref={emblaRef} className="embla">
                        <div className="embla__viewport overflow-hidden">
                            <div className="embla__container flex">
                                {reviews.map((review) => (
                                    <div
                                        key={review.company}
                                        className="embla__slide min-w-full px-3 shrink-0"
                                    >
                                        <article className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full min-h-[280px]">
                                            {/* Top Row: Stars & Verified */}
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="flex items-center gap-1 text-[#00b67a]">
                                                    {Array.from({ length: 5 }).map((_, i) => (
                                                        <FaStar key={i} size={14} />
                                                    ))}
                                                </div>
                                                <div className="flex items-center gap-1 text-[#00b67a] text-xs font-medium">
                                                    <FiCheckCircle size={14} />
                                                    Verified buyer
                                                </div>
                                            </div>

                                            {/* Review Text */}
                                            <p className="text-sm text-desc leading-relaxed flex-grow mb-6">
                                                {review.review}
                                            </p>

                                            {/* Reviewer Info */}
                                            <div className="flex items-center gap-3 mt-auto">
                                                <div
                                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                                                    style={{ backgroundColor: review.color }}
                                                >
                                                    {review.initials}
                                                </div>
                                                <div>
                                                    <h3 className="text-sm font-bold text-primary">
                                                        {review.reviewer}
                                                    </h3>
                                                    <p className="text-xs text-desc">
                                                        {review.subtitle} • {review.company}
                                                    </p>
                                                </div>
                                            </div>
                                        </article>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Custom Navigation Buttons (Bottom Center) */}
                    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-4 z-10">
                        <button
                            onClick={goPrev}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-primary transition-colors duration-200"
                            aria-label="Previous review"
                        >
                            <FiChevronLeft size={18} />
                        </button>
                        <button
                            onClick={goNext}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-primary transition-colors duration-200"
                            aria-label="Next review"
                        >
                            <FiChevronRight size={18} />
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}
