"use client";

import React from "react";

type Step = {
    title: string;
    description: string;
    icon: React.ReactNode;
};

const steps: Step[] = [
    {
        title: "Measure Product",
        description:
            "It is always advised to check out your product dimensions before getting into custom packaging.",
        icon: (
            <svg viewBox="0 0 64 64" fill="none" className="h-11 w-11 stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="26" cy="22" r="10" />
                <circle cx="26" cy="22" r="3" />
                <path d="M22 32v12c0 2.2 1.8 4 4 4h24c2.2 0 4-1.8 4-4V32H22z" />
                <path d="M22 38h6M22 44h6M34 38h6M34 44h6M46 38h6M46 44h6" />
            </svg>
        ),
    },
    {
        title: "Choose Box",
        description:
            "Select the type of custom boxes you want to manufacture for your product packaging.",
        icon: (
            <svg viewBox="0 0 64 64" fill="none" className="h-11 w-11 stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M32 10L14 20v24l18 10 18-10V20L32 10z" />
                <path d="M14 20l18 10 18-10" />
                <path d="M32 30v24" />
                <path d="M40 14l8 4.5" />
                <path d="M50 20v12" />
                <path d="M50 22l-6 3v8l6-3v-8z" />
            </svg>
        ),
    },
    {
        title: "Request Quote",
        description:
            "Now is the time to get a custom quote. Fill the form and our custom packaging expert will contact you.",
        icon: (
            <svg viewBox="0 0 64 64" fill="none" className="h-11 w-11 stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="16" y="12" width="28" height="40" rx="3" />
                <path d="M22 22h16M22 30h16M22 38h10" />
                <path d="M40 34l10 10-4 4-10-10v-4h4z" />
            </svg>
        ),
    },
    {
        title: "Design & Proof",
        description:
            "Our designers create a custom dieline and share a 3D digital proof for your approval before production.",
        icon: (
            <svg viewBox="0 0 64 64" fill="none" className="h-11 w-11 stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M32 12L14 22v20l18 10 18-10V22L32 12z" />
                <path d="M14 22l18 10 18-10" />
                <path d="M32 32v20" />
                <circle cx="44" cy="44" r="8" fill="white" />
                <path d="M40 44l3 3 5-6" />
            </svg>
        ),
    },
    {
        title: "Quality Check",
        description:
            "Every box is inspected for print quality, color accuracy, and structural durability before packing.",
        icon: (
            <svg viewBox="0 0 64 64" fill="none" className="h-11 w-11 stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="34" cy="28" r="14" />
                <path d="M44 38l10 10" />
                <path d="M28 28h12M28 22h12M28 34h8" />
            </svg>
        ),
    },
    {
        title: "Fast Delivery",
        description:
            "Your order is securely packed and shipped to your doorstep with real-time tracking.",
        icon: (
            <svg viewBox="0 0 64 64" fill="none" className="h-11 w-11 stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="10" y="22" width="28" height="20" rx="2" />
                <path d="M38 28h10l6 8v6H38V28z" />
                <circle cx="20" cy="45" r="4" />
                <circle cx="46" cy="45" r="4" />
                <path d="M24 42h14" />
                <path d="M22 32l4 4 6-6" />
            </svg>
        ),
    },
];

export default function OurProcess() {
    return (
        <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1200px]">
                {/* Header */}
                <div className="text-center">
                    <h2 className="text-[32px] font-bold text-title sm:text-[38px]">
                        Our Process
                    </h2>
                    <span className="mx-auto mt-3 block h-[3px] w-12 bg-primary" />
                    <p className="mx-auto mt-5 max-w-[900px] text-[15px] leading-[1.7] text-desc">
                        Our process is quite simple. All you need to do is just follow six
                        simple steps below to start your journey on custom packaging with
                        Custom Setup Boxes! If you have any questions or concerns regarding
                        our process, then our team of packaging experts is always available
                        to help you out throughout the process.
                    </p>
                </div>

                {/* Grid */}
                <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center text-center"
                        >
                            {/* Icon Circle using your color tokens */}
                            <div className="flex h-[110px] w-[110px] items-center justify-center rounded-full bg-violet-50 text-primary">
                                {step.icon}
                            </div>

                            <h3 className="mt-6 text-[19px] font-semibold text-title">
                                {step.title}
                            </h3>

                            <p className="mt-3 max-w-[310px] text-[15px] leading-[1.65] text-desc">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}