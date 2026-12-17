"use client";

import Link from "next/link";

export default function BrandCtaBanner() {
    return (
        <section className="relative w-full overflow-hidden bg-background py-16 md:py-24">
            {/* Subtle Top Center Wave Curve */}
            <svg
                aria-hidden="true"
                viewBox="0 0 400 40"
                className="pointer-events-none absolute top-0 left-1/2 h-6 w-[320px] -translate-x-1/2 opacity-60"
                fill="none"
            >
                <path
                    d="M0 0 C120 28, 280 28, 400 0"
                    stroke="var(--color-RC_border, #d1d5db)"
                    strokeWidth="4"
                    className="stroke-RC_border"
                />
            </svg>

            {/* Main Centered Content */}
            <div className="relative z-10 mx-auto flex max-w-[820px] flex-col items-center px-4 text-center sm:px-6">
                <h2 className="mb-4 text-[28px] leading-tight font-extrabold tracking-tight text-primary sm:text-[38px]">
                    Let Our Packaging Speak Your Brand!
                </h2>

                <p className="mb-8 max-w-[680px] text-[14.5px] leading-[1.7] font-medium text-desc sm:text-[16px]">
                    Who doesn&apos;t want an extra discount when ordering something? Of
                    course, we all do! BoxesGen offers a flat 25% off on your first order.
                    All you need to do is partner with us on this journey of growth by
                    signing up for our newsletter.
                </p>

                <Link
                    href="/contact-us"
                    className="itext-base font-semibold text-white hover:text-primary border border-white hover:border-primary bg-primary hover:bg-transparent rounded-md px-4 whitespace-nowrap h-12 duration-300 inline-flex items-center justify-center gap-2.5 mt-5"
                >
                    Contact Us
                </Link>
            </div>

            {/* Subtle Bottom Center Wave Curve */}
            <svg
                aria-hidden="true"
                viewBox="0 0 400 40"
                className="pointer-events-none absolute bottom-0 left-1/2 h-6 w-[320px] -translate-x-1/2 rotate-180 opacity-60"
                fill="none"
            >
                <path
                    d="M0 0 C120 28, 280 28, 400 0"
                    stroke="var(--color-RC_border, #d1d5db)"
                    strokeWidth="4"
                    className="stroke-RC_border"
                />
            </svg>
        </section>
    );
}