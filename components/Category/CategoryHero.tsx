"use client";

import Image from "next/image";
import Link from "next/link";
import { FiChevronRight, FiArrowRight, FiCheck } from "react-icons/fi";
import { FaHome, FaLeaf, FaGem, FaTruck, FaHeadset } from "react-icons/fa";
import type { Category } from "@/data/Categories";

export default function CategoryHero({ category }: { category: Category }) {
    return (
        <section className="relative w-full overflow-hidden bg-cover bg-center pt-16" style={{ backgroundImage: "url('/images/cat-banner.png')" }}>
            {/* Main Content Container */}
            <div className="relative z-20 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
                    {/* LEFT COLUMN */}
                    <div className="flex flex-col items-start">
                        {/* Breadcrumb Pill */}
                        <nav
                            aria-label="Breadcrumb"
                            className="mb-6 inline-flex items-center gap-2 rounded-full border border-RC_border bg-white/90 px-4 py-1.5 text-xs font-medium text-primary shadow-sm sm:text-sm"
                        >
                            <Link
                                href="/"
                                className="flex items-center gap-1.5 transition hover:text-prim_hovr"
                            >
                                <FaHome className="text-primary" size={14} />
                                <span>Home</span>
                            </Link>

                            <FiChevronRight size={14} className="text-primary/70" />

                            <span className="font-semibold text-primary">
                                {category.shortName}
                            </span>
                        </nav>

                        {/* "Premium Packaging Solutions" Pill with Lines */}
                        <div className="mb-3 flex w-full max-w-[340px] items-center gap-3">
                            <span className="h-[1.5px] flex-1 bg-secondary" />
                            <span className="rounded-full border border-secondary bg-secondary/15 px-4 py-1 text-[11px] font-bold tracking-wide text-secondary uppercase sm:text-xs">
                                Premium Packaging Solutions
                            </span>
                            <span className="h-[1.5px] flex-1 bg-secondary" />
                        </div>

                        {/* Main Heading */}
                        <h1 className="mb-4 text-[34px] leading-[1.1] font-extrabold tracking-tight sm:text-[48px] lg:text-[54px]">
                            <span className="text-primary">
                                {category.name.split(" ").slice(0, 1).join(" ")}{" "}
                            </span>
                            <span className="text-secondary">
                                {category.name.split(" ").slice(1).join(" ")}
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mb-6 max-w-[620px] text-[15px] leading-[1.65] font-semibold text-desc sm:text-[16.5px]">
                            {category.description}
                        </p>

                        {/* 3 Feature Checkmarks */}
                        <div className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                            {[
                                "Fully Custom Sizes",
                                "Eco-Friendly Options",
                                "Free Design Support",
                            ].map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-2 text-sm font-bold text-primary"
                                >
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-white">
                                        <FiCheck size={12} strokeWidth={3} />
                                    </span>
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center gap-4">
                            <Link
                                href="/request-quote"
                                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-primary px-7 text-sm font-bold text-white shadow-md transition hover:bg-prim_hovr sm:text-base"
                            >
                                <span>Get Free Quote</span>
                                <FiArrowRight size={18} />
                            </Link>

                            <Link
                                href="/products"
                                className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-secondary bg-background px-8 text-sm font-bold text-primary transition hover:bg-secondary hover:text-white sm:text-base"
                            >
                                Explore Products
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Product Image */}
                    <div className="relative">

                        {/* <Image
                                src={category.image}
                                alt={category.name}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 48vw"
                                className="object-cover"
                            /> */}
                    </div>
                </div>
                <div className="relative z-20 mx-auto flex h-full max-w-[1400px] items-end px-4 pb-3 sm:px-6 lg:px-10 2xl:mt-32 mt-16 pb-10">
                    <div className="grid w-full max-w-[700px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0">
                        {/* Item 1 */}
                        <div className="flex items-center gap-2.5 border-r border-secondary/60 pr-3">
                            <FaLeaf className="shrink-0 text-secondary" size={22} />
                            <span className="text-[11px] leading-[1.2] font-bold text-white sm:text-xs">
                                Eco-Friendly <br /> Packaging
                            </span>
                        </div>

                        {/* Item 2 */}
                        <div className="flex items-center gap-2.5 sm:border-r sm:border-secondary/60 sm:pl-4">
                            <FaGem className="shrink-0 text-secondary" size={22} />
                            <span className="text-[11px] leading-[1.2] font-bold text-white sm:text-xs">
                                Premium <br /> Quality
                            </span>
                        </div>

                        {/* Item 3 */}
                        <div className="flex items-center gap-2.5 sm:border-r sm:border-secondary/60 sm:pl-4">
                            <FaTruck className="shrink-0 text-secondary" size={22} />
                            <span className="text-[11px] leading-[1.2] font-bold text-white sm:text-xs">
                                Fast Shipping
                            </span>
                        </div>

                        {/* Item 4 */}
                        <div className="flex items-center gap-2.5 sm:pl-4">
                            <FaHeadset className="shrink-0 text-secondary" size={22} />
                            <span className="text-[11px] leading-[1.2] font-bold text-white sm:text-xs">
                                24/7 <br /> Support
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}