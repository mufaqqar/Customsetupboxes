"use client";

import { useRef, useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

type FormData = {
    name: string;
    email: string;
    phone: string;
    materials: string;
    length: string;
    width: string;
    height: string;
    dimensionUnit: string;
    companyName: string;
    printingSides: string;
    cardThickness: string;
    lamination: string;
    extraFinishing: string;
    message: string;
};

const initialData: FormData = {
    name: "",
    email: "",
    phone: "",
    materials: "",
    length: "",
    width: "",
    height: "",
    dimensionUnit: "",
    companyName: "",
    printingSides: "",
    cardThickness: "",
    lamination: "",
    extraFinishing: "",
    message: "",
};

const inputClass =
    "h-[46px] w-full rounded-md border border-slate-200 bg-white px-4 text-[14px] text-title outline-none transition placeholder:text-desc focus:border-primary";

export default function QuoteForm() {
    const [data, setData] = useState<FormData>(initialData);
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    function update(name: keyof FormData, value: string) {
        setData((current) => ({ ...current, [name]: value }));
        setError("");
    }

    function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (
            !data.name.trim() ||
            !data.email.trim() ||
            !data.phone.trim() ||
            !data.materials ||
            !data.dimensionUnit ||
            !data.printingSides ||
            !data.cardThickness ||
            !data.lamination ||
            !data.extraFinishing
        ) {
            setError("Please fill in all required fields.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            setError("Please enter a valid email address.");
            return;
        }

        const request = {
            ...data,
            attachment: file
                ? { name: file.name, size: file.size, type: file.type }
                : null,
        };

        console.log("Quote inquiry:", request);
        setSubmitted(true);
        setError("");
    }

    return (
        <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1320px]">
                {/* Header */}
                <div className="mb-8 text-center">
                    <h2 className="text-[32px] font-bold leading-tight text-title sm:text-[38px]">
                        Get Custom Quote
                    </h2>
                    <p className="mx-auto mt-3 max-w-[760px] text-[15px] leading-relaxed text-desc">
                        Fill out the form to request a personalized quote for designer
                        boxes. Our experts will consult you on every aspect of your box
                        specifications.
                    </p>
                </div>

                {/* Form Container */}
                <div className="rounded-t-[28px] border border-slate-100 bg-[#f3f4f6] p-5 shadow-sm sm:p-8">
                    {submitted ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <h3 className="text-2xl font-bold text-title">
                                Thank you for your inquiry!
                            </h3>
                            <p className="mt-3 max-w-md text-sm text-desc">
                                Our packaging team will review your details and get back to
                                you with a custom quote shortly.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setData(initialData);
                                    setFile(null);
                                    setSubmitted(false);
                                }}
                                className="mt-6 rounded-md bg-primary px-6 py-3 text-xs font-semibold text-white hover:opacity-90"
                            >
                                Submit Another Inquiry
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Row 1: Name, Email, Phone */}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                <input
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    onChange={(e) => update("name", e.target.value)}
                                    placeholder="Name"
                                    required
                                    className={inputClass}
                                />
                                <input
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    onChange={(e) => update("email", e.target.value)}
                                    placeholder="Email"
                                    required
                                    className={inputClass}
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={data.phone}
                                    onChange={(e) => update("phone", e.target.value)}
                                    placeholder="+1 123-123-1234"
                                    required
                                    className={inputClass}
                                />
                            </div>

                            {/* Row 2: Materials, Length, Width, Height, Dimension Unit, Company Name */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
                                <select
                                    name="materials"
                                    value={data.materials}
                                    onChange={(e) => update("materials", e.target.value)}
                                    required
                                    className={`${inputClass} appearance-none`}
                                >
                                    <option value="">Materials</option>
                                    <option value="Kraft Cardboard">Kraft Cardboard</option>
                                    <option value="Corrugated Cardboard">Corrugated Cardboard</option>
                                    <option value="Rigid Board">Rigid Board</option>
                                    <option value="Recycled Paper">Recycled Paper</option>
                                </select>

                                <input
                                    type="text"
                                    name="length"
                                    value={data.length}
                                    onChange={(e) => update("length", e.target.value)}
                                    placeholder="Length"
                                    className={inputClass}
                                />
                                <input
                                    type="text"
                                    name="width"
                                    value={data.width}
                                    onChange={(e) => update("width", e.target.value)}
                                    placeholder="Width"
                                    className={inputClass}
                                />
                                <input
                                    type="text"
                                    name="height"
                                    value={data.height}
                                    onChange={(e) => update("height", e.target.value)}
                                    placeholder="Height"
                                    className={inputClass}
                                />
                                <select
                                    name="dimensionUnit"
                                    value={data.dimensionUnit}
                                    onChange={(e) => update("dimensionUnit", e.target.value)}
                                    required
                                    className={`${inputClass} appearance-none`}
                                >
                                    <option value="">Dimension Unit</option>
                                    <option value="cm">cm</option>
                                    <option value="inch">inch</option>
                                    <option value="mm">mm</option>
                                </select>
                                <input
                                    type="text"
                                    name="companyName"
                                    value={data.companyName}
                                    onChange={(e) => update("companyName", e.target.value)}
                                    placeholder="Company Name"
                                    className={inputClass}
                                />
                            </div>

                            {/* Row 3: Printing Sides, Card Thickness, Glossy lamination, Extra Finishing */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <select
                                    name="printingSides"
                                    value={data.printingSides}
                                    onChange={(e) => update("printingSides", e.target.value)}
                                    required
                                    className={`${inputClass} appearance-none`}
                                >
                                    <option value="">Printing Sides</option>
                                    <option value="1 Side">1 Side</option>
                                    <option value="2 Sides">2 Sides</option>
                                    <option value="No Printing">No Printing</option>
                                </select>

                                <select
                                    name="cardThickness"
                                    value={data.cardThickness}
                                    onChange={(e) => update("cardThickness", e.target.value)}
                                    required
                                    className={`${inputClass} appearance-none`}
                                >
                                    <option value="">Card Thickness</option>
                                    <option value="250gsm">250gsm</option>
                                    <option value="300gsm">300gsm</option>
                                    <option value="350gsm">350gsm</option>
                                    <option value="400gsm">400gsm</option>
                                </select>

                                <select
                                    name="lamination"
                                    value={data.lamination}
                                    onChange={(e) => update("lamination", e.target.value)}
                                    required
                                    className={`${inputClass} appearance-none`}
                                >
                                    <option value="">Glossy lamination</option>
                                    <option value="Glossy lamination">Glossy lamination</option>
                                    <option value="Matte lamination">Matte lamination</option>
                                    <option value="Soft Touch lamination">Soft Touch lamination</option>
                                    <option value="None">None</option>
                                </select>

                                <select
                                    name="extraFinishing"
                                    value={data.extraFinishing}
                                    onChange={(e) => update("extraFinishing", e.target.value)}
                                    required
                                    className={`${inputClass} appearance-none`}
                                >
                                    <option value="">Extra Finishing</option>
                                    <option value="Spot UV">Spot UV</option>
                                    <option value="Foil Stamping">Foil Stamping</option>
                                    <option value="Embossing">Embossing</option>
                                    <option value="Debossing">Debossing</option>
                                    <option value="None">None</option>
                                </select>
                            </div>

                            {/* Row 4: Message, File Upload + Submit Button */}
                            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                <textarea
                                    name="message"
                                    value={data.message}
                                    onChange={(e) => update("message", e.target.value)}
                                    placeholder="Enter your Meassage"
                                    rows={6}
                                    className="w-full resize-none rounded-md border border-slate-200 bg-white p-4 text-[14px] text-title outline-none transition placeholder:text-desc focus:border-primary"
                                />

                                <div className="flex flex-col justify-between gap-4">
                                    {/* File Input matching the "Choose File | No file chosen" layout */}
                                    <div
                                        className="flex h-[46px] w-full cursor-pointer items-center overflow-hidden rounded-md border border-slate-200 bg-white"
                                        onClick={() => fileRef.current?.click()}
                                    >
                                        <span className="flex h-full items-center border-r border-slate-200 bg-slate-100 px-4 text-[14px] text-title">
                                            Choose File
                                        </span>
                                        <span className="truncate px-4 text-[14px] text-desc">
                                            {file ? file.name : "No file chosen"}
                                        </span>
                                        <input
                                            ref={fileRef}
                                            type="file"
                                            accept=".pdf,.png,.jpg,.jpeg,.ai,.eps,.svg,.zip"
                                            className="hidden"
                                            onChange={handleFileChange}
                                        />
                                    </div>

                                    {error && (
                                        <p
                                            role="alert"
                                            className="rounded-md border border-rose-100 bg-rose-50 px-3 py-2 text-xs text-rose-700"
                                        >
                                            {error}
                                        </p>
                                    )}

                                    {/* Submit Button using your primary token */}
                                    <div className="flex justify-start">
                                        <button
                                            type="submit"
                                            className="h-[54px] w-full max-w-[390px] rounded-full bg-primary px-8 text-[15px] font-semibold uppercase tracking-wide text-white transition hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                                        >
                                            GET INQUIRY
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}