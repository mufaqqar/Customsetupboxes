"use client";

import { useState } from "react";
import Link from "next/link";

interface TocItem {
    id: string;
    title: string;
    children?: { id: string; title: string }[];
}

const tocItems: TocItem[] = [
    {
        id: "enhance-brand-visibility",
        title: "Enhance Brand Visibility With Custom Apparel Boxes",
    },
    {
        id: "launch-seasonal-collection",
        title: "Launch Your Seasonal Collection In Our Custom Apparel Printed Boxes",
    },
    {
        id: "draw-customer-attention",
        title: "Draw Customer Attention With Eco-Friendly Apparel Packaging",
    },
    {
        id: "limitless-customization",
        title: "Go Wild With Our Limitless Customization Of Custom Apparel Boxes Wholesale",
        children: [
            {
                id: "innovative-forms",
                title: "Innovative Forms And Shapes Of Custom Kraft Apparel Boxes",
            },
            {
                id: "order-custom-sized",
                title: "Order Custom-Sized Biodegradable Apparel Packaging Boxes",
            },
            {
                id: "embellishing-addons",
                title: "Embellishing Add-Ons For Cardboard Apparel Boxes With Window",
            },
        ],
    },
    {
        id: "why-order-custom",
        title: "Why You Should Order Custom Printed Boxes Wholesale From Us",
    },
];

const apparelBoxLinks = [
    { label: "Personalized Tie Boxes", href: "/products/personalized-tie-boxes" },
    { label: "Customized Lingerie Boxes", href: "/products/customized-lingerie-boxes" },
    { label: "Custom T-shirt Packaging Boxes", href: "/products/custom-t-shirt-packaging-boxes" },
    { label: "Premium Underwear Boxes", href: "/products/premium-underwear-boxes" },
    { label: "Custom Clothing Boxes Wholesale", href: "/products/custom-clothing-boxes-wholesale" },
    { label: "Custom Luxury Cufflink Boxes", href: "/products/custom-luxury-cufflink-boxes" },
    { label: "Custom Clothing Subscription Boxes", href: "/products/custom-clothing-subscription-boxes" },
];

export default function EverythingAboutSection() {
    const [activeId, setActiveId] = useState("enhance-brand-visibility");

    return (
        <section className="w-full bg-background py-10 md:py-14">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
                {/* Top Section Heading */}
                <div className="mb-6">
                    <h2 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                        Everything About Custom Apparel Boxes
                    </h2>
                    <span className="mt-2 block h-[3px] w-16 rounded-full bg-secondary" />
                </div>

                {/* Main Two-Column Wrapper */}
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_1fr]">
                    {/* LEFT SIDEBAR: "On this page" */}
                    <aside className="max-h-[680px] overflow-y-auto rounded-[10px] border border-RC_border bg-[#f4f8f6] p-5 shadow-sm">
                        <h3 className="mb-3 text-sm font-bold text-RC_Green">
                            On this page
                        </h3>

                        <nav aria-label="On this page" className="flex flex-col gap-1">
                            {tocItems.map((item) => {
                                const isActive = activeId === item.id;
                                return (
                                    <div key={item.id} className="flex flex-col">
                                        <a
                                            href={`#${item.id}`}
                                            onClick={() => setActiveId(item.id)}
                                            className={`rounded-md px-3 py-2.5 text-[13px] leading-snug transition ${
                                                isActive
                                                    ? "border-l-[3px] border-RC_Green bg-white font-bold text-RC_Green shadow-sm"
                                                    : "border-l-[3px] border-transparent text-desc hover:text-primary"
                                            }`}
                                        >
                                            {item.title}
                                        </a>

                                        {/* Sub-items */}
                                        {item.children && (
                                            <div className="mt-1 ml-4 flex flex-col gap-1 pl-2">
                                                {item.children.map((sub) => (
                                                    <a
                                                        key={sub.id}
                                                        href={`#${sub.id}`}
                                                        onClick={() => setActiveId(sub.id)}
                                                        className={`rounded-md px-3 py-1.5 text-[12.5px] leading-snug transition ${
                                                            activeId === sub.id
                                                                ? "font-semibold text-RC_Green"
                                                                : "text-desc hover:text-primary"
                                                        }`}
                                                    >
                                                        {sub.title}
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </nav>
                    </aside>

                    {/* RIGHT CONTENT PANEL */}
                    <div className="max-h-[680px] overflow-y-auto rounded-[10px] border border-RC_border bg-white px-6 py-7 shadow-sm sm:px-9 sm:py-8">
                        {/* Section 1 */}
                        <article id="enhance-brand-visibility" className="mb-10">
                            <div className="mb-4 flex items-center gap-3">
                                <span className="h-7 w-[4px] shrink-0 rounded-full bg-RC_Green" />
                                <h3 className="text-xl font-extrabold tracking-tight text-primary sm:text-2xl">
                                    Enhance Brand Visibility With Custom Apparel Boxes
                                </h3>
                            </div>

                            <p className="mb-5 text-[15px] leading-[1.75] text-desc">
                                Apart from multi-billion dollar American clothing corporations.
                                There are many small and medium-sized businesses along with
                                independent designers practicing in the fashion world. Competing
                                with these ambitious brands was never this easy. Because, BoxesGen
                                is offering custom apparel boxes with logo. These{" "}
                                <Link
                                    href="/products/custom-packaging-boxes"
                                    className="font-semibold text-RC_Green underline decoration-RC_Green/60 underline-offset-4 transition hover:text-prim_hovr"
                                >
                                    industry-specific packaging boxes
                                </Link>{" "}
                                are printed with your brand name, logo, color, and product details
                                using state-of-the-art printing technology. That allows customers
                                to easily identify your brand. Moreover, you can laminate these
                                boxes with contrasting finishes for spellbinding results. As we have
                                an amazing collection. Such as:
                            </p>

                            {/* Bullet List of Links */}
                            <ul className="mb-6 space-y-3 pl-5 list-disc marker:text-RC_Green">
                                {apparelBoxLinks.map((link) => (
                                    <li key={link.label} className="text-[15px] leading-relaxed">
                                        <Link
                                            href={link.href}
                                            className="font-medium text-RC_Green underline decoration-RC_Green/70 underline-offset-4 transition hover:text-prim_hovr"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            <p className="text-[15px] leading-[1.75] text-desc">
                                So expand your business with our custom boxes with logo and improve
                                your market standing. We offer a free quote, sample, and 3D mockup.
                            </p>
                        </article>

                        {/* Section 2 (Visible at bottom of scroll container) */}
                        <article id="launch-seasonal-collection" className="pt-2">
                            <div className="flex items-center gap-3">
                                <span className="h-7 w-[4px] shrink-0 rounded-full bg-RC_Green" />
                                <h3 className="text-xl font-extrabold tracking-tight text-primary sm:text-2xl">
                                    Launch Your Seasonal Collection In Our Custom Apparel Printed Boxes
                                </h3>
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    );
}