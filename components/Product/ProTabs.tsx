"use client";

const ProTabs = () => {
    return (
        <section className="py-16">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
                <Tab2 />
            </div>
        </section>
    );
};

export default ProTabs;

const Tab2 = () => {
    return (
        <div className="px-[18px]">
            {/* Centered Header */}
            <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-[42px] font-extrabold text-primary leading-tight mb-4">
                    Kraft Soap Boxes Specifications
                </h2>
                <p className="text-base sm:text-lg text-desc max-w-4xl mx-auto leading-relaxed">
                    Explore the materials, dimensions, printing options, and customization details for our kraft soap boxes.
                    <br className="hidden sm:inline" />
                    Every order can be tailored to your product and branding requirements.
                </p>
            </div>

            {/* Specification Table */}
            <div className="overflow-x-auto rounded-[12px] border border-[#e2e6ea]">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-primary text-white">
                            <th className="text-left text-lg font-bold px-6 py-4 w-[34%] border-r border-white/20">
                                Specification
                            </th>
                            <th className="text-left text-lg font-bold px-6 py-4 w-[66%]">
                                Available Options
                            </th>
                        </tr>
                    </thead>
                    <tbody className="text-base">
                        {[
                            ["Material", "Natural brown kraft paperboard"],
                            ["Dimensions (L × W × H)", "Custom sizes available"],
                            ["Box Styles", "Tuck end, sleeve, window, two-piece and drawer"],
                            ["Printing", "Digital, offset, CMYK and PMS"],
                            ["Finishing", "Matte, gloss, foil stamping and embossing"],
                            ["Minimum Order Quantity", "100 boxes"],
                            ["Customization", "Custom design, logo and size"],
                            ["Design Proof", "Free 3D mockup"],
                            ["Turnaround Time", "6–8 days"],
                            ["Shipping", "Free shipping US-wide"],
                        ].map(([label, value], idx) => (
                            <tr key={idx} className="border-t border-[#e2e6ea]">
                                <td className="px-6 py-4 font-bold text-primary bg-primary/5 border-r border-[#e2e6ea] w-[34%]">
                                    {label}
                                </td>
                                <td className="px-6 py-4 text-title bg-white w-[66%]">
                                    {value}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Bottom Note */}
            <p className="text-center text-sm sm:text-base text-desc mt-6">
                Final specifications depend on your packaging requirements.
            </p>
        </div>
    );
};