"use client";

import { useState } from "react";
import { FiChevronRight, FiChevronDown } from "react-icons/fi";

const capabilities = [
    "Global Sourcing",
    "Price Match Guarantee",
    "3D Design Services",
    "Flexible Lead Times",
    "High-Volume Printing",
    "24/7 Support",
    "Custom Payment Plans",
    "Warehousing & Inventory",
];

const faqs = [
    {
        question: "What are the benefits of using custom mailer boxes?",
        answer:
            "Custom mailer boxes protect your products during transit while creating an unboxing experience that boosts brand recognition, customer loyalty, and repeat purchases.",
    },
    {
        question: "Can I get personalized mailer boxes with my logo?",
        answer:
            "Yes. We offer full-color custom printing, foil stamping, embossing, and custom sizing so your brand logo and artwork stand out on every box.",
    },
    {
        question: "What types of mailer packaging are available at BoxesGen?",
        answer:
            "We provide corrugated mailer boxes, folding cartons, subscription boxes, rigid mailers, and eco-friendly kraft mailers tailored to your product dimensions.",
    },
    {
        question: "Are your mailer boxes eco-friendly?",
        answer:
            "Absolutely. We offer recyclable, biodegradable, and FSC-certified kraft board options with soy-based inks to reduce environmental impact.",
    },
    {
        question: "Can small businesses order custom mailers in smaller quantities?",
        answer:
            "Yes, we support flexible minimum order quantities for startups and small businesses so you can scale without overstocking.",
    },
];

export default function CapabilitiesAndFaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-12 md:py-16">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
                    {/* LEFT COLUMN: Our Capabilities */}
                    <div>
                        <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-primary sm:text-[32px]">
                            Our Capabilities
                        </h2>

                        <p className="mb-8 max-w-[560px] text-[15px] leading-[1.75] text-desc">
                            At BoxesGen, we are committed to delivering exceptional packaging
                            solutions customized to your needs. From innovative design to
                            seamless delivery, we ensure excellence at every step, bringing your
                            vision to life with precision and care.
                        </p>

                        {/* 8-Card Capabilities Grid */}
                        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                            {capabilities.map((item) => (
                                <div
                                    key={item}
                                    className="flex min-h-[82px] items-center justify-center rounded-[12px] border border-RC_border bg-[#f5f5f5] px-3 py-4 text-center text-[13px] leading-snug font-medium text-primary transition hover:border-RC_Green hover:bg-RC_Green/10"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Frequently Asked Questions */}
                    <div>
                        <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-primary sm:text-[32px]">
                            Frequently Asked Questions
                        </h2>

                        <div className="flex flex-col gap-3">
                            {faqs.map((faq, idx) => {
                                const isOpen = openIndex === idx;
                                return (
                                    <div
                                        key={faq.question}
                                        className="overflow-hidden rounded-[10px] border border-RC_border bg-[#f8fafc] transition"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => toggleFaq(idx)}
                                            aria-expanded={isOpen}
                                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[14.5px] font-medium text-desc transition hover:text-primary"
                                        >
                                            <span>{faq.question}</span>
                                            {isOpen ? (
                                                <FiChevronDown
                                                    size={18}
                                                    className="shrink-0 text-RC_Green"
                                                />
                                            ) : (
                                                <FiChevronRight
                                                    size={18}
                                                    className="shrink-0 text-desc"
                                                />
                                            )}
                                        </button>

                                        {isOpen && (
                                            <div className="border-t border-RC_border bg-white px-5 py-3.5 text-[14px] leading-relaxed text-desc">
                                                {faq.answer}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}