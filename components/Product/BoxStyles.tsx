"use client";

import Image from "next/image";
import Link from "next/link";

const boxStyles = [
    {
        title: "Straight Tuck End",
        image: "/images/gallery/1.jpg",
    },
    {
        title: "Reverse Tuck End",
        image: "/images/gallery/2.jpg",
    },
    {
        title: "Sleeve Boxes",
        image: "/images/gallery/3.jpg",
    },
    {
        title: "Window Boxes",
        image: "/images/gallery/4.jpg",
    },
    {
        title: "Two-Piece Boxes",
        image: "/images/gallery/5.jpg",
    },
    {
        title: "Slide Drawer Boxes",
        image: "/images/gallery/6.jpg",
    },
    {
        title: "Auto Bottom Boxes",
        image: "/images/gallery/7.jpg",
    },
    {
        title: "Flip Top Boxes",
        image: "/images/gallery/8.jpg",
    },
];

const BoxStyles = () => {
    return (
        <section className="py-16">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
                {/* Centered Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl sm:text-[44px] font-extrabold text-primary leading-tight mb-3">
                        Explore Our Kraft Soap Box Styles
                    </h2>
                    <p className="text-base sm:text-lg text-desc max-w-4xl mx-auto leading-relaxed">
                        Choose from a variety of box styles designed to protect your soaps and enhance their shelf appeal.
                        <br className="hidden sm:inline" />
                        Customize each structure to match your product, branding, and packaging needs.
                    </p>
                </div>

                {/* 4x2 Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {boxStyles.map((style, idx) => (
                        <Link
                            key={idx}
                            href="#"
                            className="group bg-white rounded-[14px] border border-[#e2e6ea] overflow-hidden shadow-[0_1px_12px_rgb(0,0,0,.06)] hover:shadow-[0_6px_22px_rgb(0,0,0,.1)] transition-all duration-200 flex flex-col"
                        >
                            {/* Image Area */}
                            <div className="relative w-full aspect-[4/3.2] bg-primary/5 overflow-hidden">
                                <Image
                                    src={style.image}
                                    alt={style.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 25vw"
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>

                            {/* Card Title Bar */}
                            <div className="bg-white py-3.5 px-3 text-center border-t border-[#e2e6ea]">
                                <h3 className="text-base sm:text-lg font-extrabold text-title leading-snug">
                                    {style.title}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BoxStyles;