"use client";

import Image from "next/image";

const ScrollContent = () => {
    return (
        <section className="py-16">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
                {/* Centered Main Title */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl sm:text-[42px] font-extrabold text-primary leading-tight">
                        Custom Kraft Soap Boxes for Your Brand
                    </h2>
                </div>

                {/* Main 2-Column Layout */}
                <div className="flex md:flex-row flex-col gap-8 lg:gap-12 items-start">
                    {/* LEFT: Tall Rounded Image */}
                    <div className="relative md:w-2/5 w-full rounded-2xl overflow-hidden bg-primary/5 aspect-[4/4.6] border border-[#e2e6ea]">
                        <Image
                            src="/images/p2.jpg"
                            alt="Custom Kraft Soap Boxes for Your Brand"
                            fill
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover"
                        />
                    </div>

                    {/* RIGHT: Scrollable Content */}
                    <div className="md:w-3/5 w-full scrollDiv overflow-y-auto pr-4 h-[560px] lg:h-[590px]">
                        <div className="scrollContent space-y-7">
                            {/* Block 1 */}
                            <div>
                                <h3 className="text-xl sm:text-[24px] font-extrabold text-RC_Green mb-2.5 leading-snug">
                                    Premium Packaging for Handmade Soaps
                                </h3>
                                <p className="text-base sm:text-[17px] leading-[1.6] text-primary">
                                    Present your handmade and organic soaps in natural kraft packaging
                                    that complements your brand. Each box can be designed around your
                                    product dimensions and presentation needs.
                                </p>
                            </div>

                            {/* Block 2 */}
                            <div>
                                <h3 className="text-xl sm:text-[24px] font-extrabold text-RC_Green mb-2.5 leading-snug">
                                    Packaging Designed Around Your Product
                                </h3>
                                <p className="text-base sm:text-[17px] leading-[1.6] text-primary">
                                    Choose a suitable structure for individual soap bars, gift sets, or product
                                    collections. Custom sizing helps create a practical fit and a polished
                                    finished look.
                                </p>
                            </div>

                            {/* Block 3 */}
                            <div>
                                <h3 className="text-xl sm:text-[24px] font-extrabold text-RC_Green mb-2.5 leading-snug">
                                    Build a Recognizable Brand Identity
                                </h3>
                                <p className="text-base sm:text-[17px] leading-[1.6] text-primary">
                                    Add your logo, brand colors, product details, and artwork to create a
                                    distinctive packaging experience. Select printing and finishing options to
                                    suit your budget and style.
                                </p>
                            </div>

                            {/* Block 4 */}
                            <div>
                                <h3 className="text-xl sm:text-[24px] font-extrabold text-RC_Green mb-2.5 leading-snug">
                                    Suitable for Retail, Gifting and Online Stores
                                </h3>
                                <p className="text-base sm:text-[17px] leading-[1.6] text-primary">
                                    Whether your soaps are sold in boutiques, retail stores, or online,
                                    customized kraft boxes can help create a consistent brand presentation
                                    for your customers.
                                </p>
                            </div>
                            {/* Block 5 */}
                            <div>
                                <h3 className="text-xl sm:text-[24px] font-extrabold text-RC_Green mb-2.5 leading-snug">
                                    Suitable for Retail, Gifting and Online Stores
                                </h3>
                                <p className="text-base sm:text-[17px] leading-[1.6] text-primary">
                                    Whether your soaps are sold in boutiques, retail stores, or online,
                                    customized kraft boxes can help create a consistent brand presentation
                                    for your customers.
                                </p>
                            </div>
                            {/* Block 6 */}
                            <div>
                                <h3 className="text-xl sm:text-[24px] font-extrabold text-RC_Green mb-2.5 leading-snug">
                                    Suitable for Retail, Gifting and Online Stores
                                </h3>
                                <p className="text-base sm:text-[17px] leading-[1.6] text-primary">
                                    Whether your soaps are sold in boutiques, retail stores, or online,
                                    customized kraft boxes can help create a consistent brand presentation
                                    for your customers.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ScrollContent;