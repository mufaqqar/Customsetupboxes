"use client";

import { useState } from "react";
import { FaTimes, FaChevronDown } from "react-icons/fa";

type QuoteFormProps = {
    onClose?: () => void;
    productName?: string;
};

const QuoteForm = ({
    onClose,
    productName = "Custom Compostable Mailers",
}: QuoteFormProps) => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        packagingType: "Mailing Bags",
        productType: productName,
        quantity: "",
        description: "",
        companyName: "",
        phone: "",
    });

    function handleChange(
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        // Handle quote submission here
    }

    return (
        <section className="bg-background py-10 px-4 sm:px-6">
            <div className="max-w-[560px] mx-auto bg-white rounded-[14px] border border-RC_border shadow-[0_10px_40px_rgb(0,0,0,.08)] p-5 sm:p-7 relative">
                {/* Close Button */}
                {onClose && (
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/10 text-primary hover:bg-primary/20 flex items-center justify-center transition"
                    >
                        <FaTimes size={14} />
                    </button>
                )}

                {/* Header */}
                <div className="mb-5">
                    <h2 className="text-2xl sm:text-[28px] font-bold text-title leading-[1.25] mb-2 pr-6">
                        Get Your Free Quote for {productName}
                    </h2>
                    <p className="text-xl sm:text-[24px] font-bold italic text-RC_Green leading-tight">
                        Fast response. No commitment.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-3.5">
                    {/* Row 1: First Name / Last Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="First Name"
                            className="w-full h-[42px] px-3.5 rounded-[8px] border border-RC_border bg-white text-sm text-primary placeholder:text-desc focus:border-primary outline-none transition"
                        />
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Last Name *"
                            required
                            className="w-full h-[42px] px-3.5 rounded-[8px] border border-RC_border bg-white text-sm text-primary placeholder:text-desc focus:border-primary outline-none transition"
                        />
                    </div>

                    {/* Email Address */}
                    <div>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email Address *"
                            required
                            className="w-full h-[42px] px-3.5 rounded-[8px] border border-RC_border bg-white text-sm text-primary placeholder:text-desc focus:border-primary outline-none transition"
                        />
                    </div>

                    {/* Select 1: Packaging Type */}
                    <div className="relative">
                        <select
                            name="packagingType"
                            value={formData.packagingType}
                            onChange={handleChange}
                            className="w-full h-[42px] px-3.5 pr-10 rounded-[8px] border border-RC_border bg-white text-sm text-primary appearance-none focus:border-primary outline-none transition"
                        >
                            <option value="Mailing Bags">Mailing Bags</option>
                            <option value="Soap Boxes">Soap Boxes</option>
                            <option value="Cosmetic Boxes">Cosmetic Boxes</option>
                            <option value="Mailer Boxes">Mailer Boxes</option>
                            <option value="Rigid Boxes">Rigid Boxes</option>
                        </select>
                        <FaChevronDown
                            size={12}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-desc pointer-events-none"
                        />
                    </div>

                    {/* Select 2: Product Type */}
                    <div className="relative">
                        <select
                            name="productType"
                            value={formData.productType}
                            onChange={handleChange}
                            className="w-full h-[42px] px-3.5 pr-10 rounded-[8px] border border-RC_border bg-white text-sm text-primary appearance-none focus:border-primary outline-none transition"
                        >
                            <option value={productName}>{productName}</option>
                            <option value="Kraft Soap Boxes">Kraft Soap Boxes</option>
                            <option value="Custom Compostable Mailers">
                                Custom Compostable Mailers
                            </option>
                            <option value="Custom Mailer Boxes">
                                Custom Mailer Boxes
                            </option>
                        </select>
                        <FaChevronDown
                            size={12}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-desc pointer-events-none"
                        />
                    </div>

                    {/* Approx Quantity */}
                    <div>
                        <input
                            type="text"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            placeholder="Approx. Quantity"
                            className="w-full h-[42px] px-3.5 rounded-[8px] border border-RC_border bg-white text-sm text-primary placeholder:text-desc focus:border-primary outline-none transition"
                        />
                        <p className="text-xs text-desc mt-1.5">
                            Rough idea is fine – helps us quote better
                        </p>
                    </div>

                    {/* Description Textarea */}
                    <div>
                        <textarea
                            name="description"
                            rows={3}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Brief Description - e.g., logo colors, timeline, special requests"
                            className="w-full px-3.5 py-2.5 rounded-[8px] border border-RC_border bg-white text-sm text-primary placeholder:text-desc focus:border-primary outline-none transition resize-y"
                        />
                    </div>

                    {/* Attachments */}
                    <div>
                        <label className="block text-xs font-medium text-primary mb-1.5">
                            Attachments (jpg, png, svg, pdf)
                        </label>
                        <input
                            type="file"
                            accept=".jpg,.jpeg,.png,.svg,.pdf,.eps,.ai"
                            className="w-full h-[42px] rounded-[8px] border border-RC_border bg-white text-sm text-desc file:h-full file:px-3.5 file:border-0 file:border-r file:border-RC_border file:bg-primary/5 file:text-primary file:text-sm file:font-medium file:mr-3 cursor-pointer"
                        />
                        <p className="text-xs text-desc mt-1.5">
                            Accepted file types: jpg, png, svg, pdf, eps, ai. Max. file size: 20 MB.
                        </p>
                    </div>

                    {/* Row: Company Name / Phone Number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                        <div>
                            <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                placeholder="Company Name"
                                className="w-full h-[42px] px-3.5 rounded-[8px] border border-RC_border bg-white text-sm text-primary placeholder:text-desc focus:border-primary outline-none transition"
                            />
                            <p className="text-xs text-desc mt-1.5">
                                If contacting on behalf of a business
                            </p>
                        </div>

                        <div>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Phone Number"
                                className="w-full h-[42px] px-3.5 rounded-[8px] border border-RC_border bg-white text-sm text-primary placeholder:text-desc focus:border-primary outline-none transition"
                            />
                            <p className="text-xs text-desc mt-1.5">
                                If you prefer a call/text
                            </p>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                        <button
                            type="submit"
                            className="h-[40px] px-5 rounded-[6px] bg-secondary hover:bg-prim_hovr text-white text-sm font-bold transition"
                        >
                            Get My Quote!
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default QuoteForm;