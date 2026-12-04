
"use client"
import { useState } from "react";
import { FaCheck } from "react-icons/fa";

const ProTabs = () => {
    const [activeTab, setActiveTab] = useState("description");

    return (
        <section className='py-16 bg-background'>
            <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
                {/* Tabs */}
                <ul className="flex gap-2 items-center p-1.5 rounded-[10px] border-b-3 border-[#e2e6ea]">
                    <li>
                        <button
                            onClick={() => setActiveTab("description")}
                            className={`text-[13px] leading-4 font-semibold px-5.5 py-2.5 rounded-lg border 
                            ${activeTab === "description"
                                    ? "bg-primary text-white"
                                    : "bg-white text-title border-[#e2e6ea] hover:bg-primary hover:text-white"
                                }`}
                        >
                            Description
                        </button>
                    </li>

                    <li>
                        <button
                            onClick={() => setActiveTab("specification")}
                            className={`text-[13px] leading-4 font-semibold px-5.5 py-2.5 rounded-lg border 
                            ${activeTab === "specification"
                                    ? "bg-primary text-white"
                                    : "bg-white text-title border-[#e2e6ea] hover:bg-primary hover:text-white"
                                }`}
                        >
                            Specification
                        </button>
                    </li>
                </ul>
                {/* Content */}
                <div className='pt-4'>
                    <div className='bg-white md:py-10 md:px-7.5 px-4 py-5 rounded-[15px] shadow-[0_1px_20px_rgb(0,0,0,.09)]'>
                        {activeTab === "description" ? <Tab1 /> : <Tab2 />}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProTabs;

const Tab1 = () => {
    return (
        <div className='scrollDiv overflow-y-auto px-[18px] h-[500px]'>
            <div className='scrollContent'>
                <h2 className=''>
                    Custom Boxes Wholesale Suppliers in the USA
                </h2>
                <p className=''>
                    Product packaging has to work in several settings at once: on a shelf, in a warehouse and in a customer hands. Custom Setup Boxes manufactures custom-printed boxes at wholesale rates for businesses across the USA, from small independent sellers to larger retail operations. We focus on durable construction, clean print and finishes that give packaging a premium feel without unnecessary complexity.
                </p>
                <p>
                    Starting a new product line or scaling an existing one? We supply custom boxes in bulk at competitive wholesale prices. Choose retail display boxes, protective shipping cartons or luxury presentation packaging in the style, size and finish that suit your product. Our range gives you room to create packaging that is both practical and memorable.
                </p>
                <h2 className=''>
                    Custom Logo Printing and Wholesale Finishing
                </h2>
                <p>
                    Logos and brand artwork turn a plain box into a recognisable part of your product presentation. We offer full-colour printing alongside embossing, debossing, foil stamping, soft-touch lamination and die-cut windows. These options add texture and visual interest while bulk production helps keep unit costs under control and branding consistent.
                </p>
                <h2>
                    How Packaging Protects and Promotes Your Brand
                </h2>
                <p>
                    Packaging has a dual role: it protects what is inside and communicates what the brand stands for. Well-designed boxes can make a product easier to merchandise, reduce handling damage and create a better unboxing moment. When customers can see and feel the care that went into the packaging, it can strengthen trust and encourage repeat orders.
                </p>
                <h2>
                    Increase Brand Value with Custom Setup Boxes
                </h2>
                <p>
                    Every custom box we produce can be tailored to your product and sales channel. Our team can help you choose the right structure, material and finish to support recognition, protection and perceived value. We work with brands of different sizes to create packaging that fits both their product and their budget.
                </p>
            </div>
        </div>
    )
}

const Tab2 = () => {
    return (
        <div className="px-[18px]">
            <h3 className="text-lg font-bold text-title mb-5 flex items-center gap-2">
                <FaCheck className="text-primary" />  Specifications
            </h3>
            <table className="spec-table">
                <tbody>
                    <tr>
                        <td>Box Style</td>
                        <td>Custom mailers, folding cartons, corrugated shippers and rigid boxes</td>
                    </tr>
                    <tr>
                        <td>Dimension (L + W + H)</td>
                        <td>Made to your product dimensions</td>
                    </tr>
                    <tr>
                        <td>Quantity</td>
                        <td>Flexible runs — ask about low-volume options</td>
                    </tr>
                    <tr>
                        <td>Paper Stock</td>
                        <td>Kraft, corrugated, folding carton board and rigid greyboard in a range of thicknesses</td>
                    </tr>
                    <tr>
                        <td>Printing</td>
                        <td>Unprinted, full colour or Pantone spot colours</td>
                    </tr>
                    <tr>
                        <td>Finishing</td>
                        <td>Matte or gloss lamination, spot UV, foil stamping and embossing</td>
                    </tr>
                    <tr>
                        <td>Included Options</td>
                        <td>Die cutting, gluing, scoring and perforation</td>
                    </tr>
                    <tr>
                        <td>Proof</td>
                        <td>Digital proof plus an optional physical sample</td>
                    </tr>
                    <tr>
                        <td>Turnaround</td>
                        <td>Typically 7–12 working days after artwork approval</td>
                    </tr>
                    <tr>
                        <td>Shipping</td>
                        <td>Flat-packed or assembled, shipped nationwide by trusted carriers</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}