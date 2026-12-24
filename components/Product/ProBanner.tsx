"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaArrowLeft,
    FaArrowRight,
    FaCheck,
    FaShoppingCart,
    FaMinus,
    FaPlus,
} from "react-icons/fa";
import { FiSearch, FiHome } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { HiOutlineCube, HiOutlineTruck } from "react-icons/hi";
import { LuTimer } from "react-icons/lu";
import { useCart } from "../Cart/CartProvider";
import type { Product } from "@/data/Products";
import QuoteForm from "./QuoteForm";

const ProBanner = ({ data }: { data: Product }) => {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);
    const [quantity, setQuantity] = useState(100);
    const [activeImage, setActiveImage] = useState(0);
    const [quoteOpen, setQuoteOpen] = useState(false);

    const minOrder = 100;
    const unitPrice = 0.30;
    const originalPrice = 0.50;

    // Lock scroll & close on Escape when modal is open
    useEffect(() => {
        if (!quoteOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setQuoteOpen(false);
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [quoteOpen]);

    function handleAddToCart() {
        addItem({
            slug: data.slug,
            name: data.name,
            image: data.image,
            startingPrice: data.startingPrice,
            category: data.category,
        });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 2500);
    }

    function handleQuantityChange(val: number) {
        setQuantity(Math.max(minOrder, val));
    }

    const galleryImages =
        data.gallery && data.gallery.length > 0
            ? data.gallery
            : [
                  "/images/gallery/1.jpg",
                  "/images/gallery/2.jpg",
                  "/images/gallery/3.jpg",
                  "/images/gallery/4.jpg",
                  "/images/gallery/5.jpg",
                  "/images/gallery/6.jpg",
                  "/images/gallery/7.jpg",
                  "/images/gallery/8.jpg",
              ];

    return (
        <section className="pt-6 pb-12 text-primary">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
                {/* Top Breadcrumb */}
                <nav className="flex items-center gap-2 text-[15px] mb-6 text-desc">
                    <Link href="/" className="text-primary hover:text-RC_Green">
                        <FiHome size={20} />
                    </Link>
                    <span className="text-desc/60">&gt;</span>
                    <Link href="/custom-boxes" className="hover:text-RC_Green">
                        Custom Boxes
                    </Link>
                    <span className="text-desc/60">&gt;</span>
                    <span className="text-RC_Green font-medium">{data.name}</span>
                </nav>

                {/* Main Product Grid */}
                <div className="grid lg:grid-cols-12 grid-cols-1 gap-8 lg:gap-12 items-start">
                    {/* LEFT COLUMN: Gallery + Thumbnails */}
                    <div className="lg:col-span-6">
                        {/* Main Image */}
                        <div className="relative rounded-2xl overflow-hidden bg-primary/5 aspect-[4/3.1] w-full border border-RC_border">
                            <img
                                src={galleryImages[activeImage] || galleryImages[0]}
                                alt={data.name}
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button"
                                aria-label="Zoom image"
                                className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center text-primary hover:scale-105 transition border border-RC_border"
                            >
                                <FiSearch size={20} />
                            </button>
                        </div>

                        {/* Thumbnail Carousel */}
                        <div className="relative mt-4 flex items-center gap-3">
                            <button
                                type="button"
                                aria-label="Previous image"
                                className="absolute -left-4 z-10 w-10 h-10 rounded-full bg-white shadow-md border border-RC_border flex items-center justify-center text-primary hover:bg-primary/5"
                            >
                                <FaArrowLeft size={14} />
                            </button>

                            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar px-2 py-1 w-full">
                                {galleryImages.slice(0, 5).map((img, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => setActiveImage(idx)}
                                        className={`relative flex-shrink-0 w-[120px] h-[88px] rounded-xl overflow-hidden bg-primary/5 border-2 transition ${
                                            activeImage === idx
                                                ? "border-RC_Green"
                                                : "border-transparent hover:border-RC_border"
                                        }`}
                                    >
                                        <img
                                            src={img}
                                            alt={`${data.name} thumbnail ${idx + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                aria-label="Next image"
                                className="absolute -right-4 z-10 w-10 h-10 rounded-full bg-white shadow-md border border-RC_border flex items-center justify-center text-primary hover:bg-primary/5"
                            >
                                <FaArrowRight size={14} />
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Product Details */}
                    <div className="lg:col-span-6">
                        {/* Title & Description */}
                        <h1 className="text-3xl sm:text-[40px] font-extrabold tracking-tight text-primary leading-tight mb-3">
                            {data.name}
                        </h1>
                        <p className="text-[15px] leading-[1.6] text-desc mb-2.5">
                            {data.description ||
                                "Give your handmade and organic soaps a natural, premium presentation with our custom kraft soap boxes. Designed to protect your products and enhance your brand, these boxes are available in custom sizes, styles, printing, and finishing options."}
                        </p>

                        <button
                            type="button"
                            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-RC_Green underline underline-offset-4 mb-4"
                        >
                            Read More <span className="text-xs">⌄</span>
                        </button>

                        {/* Price Row */}
                        <div className="flex flex-wrap items-center gap-3 mb-5">
                            <span className="text-2xl text-desc line-through font-medium">
                                ${originalPrice.toFixed(2)}
                            </span>
                            <span className="text-[34px] font-extrabold text-RC_Green leading-none">
                                ${unitPrice.toFixed(2)}
                            </span>
                            <span className="text-[15px] text-primary font-medium">
                                per box
                            </span>

                            <span className="ml-1 bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-full">
                                40% OFF
                            </span>

                            <span className="h-5 w-[1px] bg-RC_border mx-1 hidden sm:inline-block" />

                            <span className="inline-flex items-center gap-1.5 text-RC_Green font-bold text-[15px]">
                                <span className="w-5 h-5 rounded-full bg-RC_Green text-white flex items-center justify-center">
                                    <FaCheck size={10} />
                                </span>
                                In Stock
                            </span>
                        </div>

                        <hr className="border-RC_border mb-4" />

                        {/* Min Order / Customization / Quantity */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 items-center pb-5 border-b border-RC_border mb-5">
                            <div>
                                <p className="text-xs sm:text-sm text-desc mb-1">
                                    Minimum Order
                                </p>
                                <p className="text-lg sm:text-xl font-extrabold text-primary">
                                    100 Boxes
                                </p>
                            </div>

                            <div className="sm:border-l sm:border-RC_border sm:pl-5">
                                <p className="text-xs sm:text-sm text-desc mb-1">
                                    Customization
                                </p>
                                <p className="text-lg sm:text-xl font-extrabold text-primary">
                                    Available
                                </p>
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                                <p className="text-xs sm:text-sm text-desc mb-1">
                                    Quantity
                                </p>
                                <div className="inline-flex items-center border border-RC_border rounded-lg overflow-hidden bg-white">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleQuantityChange(quantity - 50)
                                        }
                                        className="w-10 h-9 flex items-center justify-center text-primary hover:bg-primary/10 border-r border-RC_border"
                                    >
                                        <FaMinus size={12} />
                                    </button>
                                    <input
                                        type="number"
                                        value={quantity}
                                        onChange={(e) =>
                                            handleQuantityChange(
                                                Number(e.target.value) || minOrder
                                            )
                                        }
                                        className="w-16 text-center font-bold text-base text-primary bg-white outline-none"
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleQuantityChange(quantity + 50)
                                        }
                                        className="w-10 h-9 flex items-center justify-center text-primary hover:bg-primary/10 border-l border-RC_border"
                                    >
                                        <FaPlus size={12} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                className="w-full h-[54px] rounded-lg bg-primary hover:bg-secondary text-white font-bold text-lg flex items-center justify-center gap-3 transition shadow-sm"
                            >
                                {added ? (
                                    <FaCheck size={18} />
                                ) : (
                                    <FaShoppingCart size={18} />
                                )}
                                {added ? "Added to Cart" : "Add to Cart"}
                            </button>

                            <button
                                type="button"
                                onClick={() => setQuoteOpen(true)}
                                className="w-full h-[54px] rounded-lg border-2 border-primary bg-white hover:bg-primary/5 text-primary font-bold text-lg flex items-center justify-center gap-3 transition"
                            >
                                <MdOutlineEmail size={20} />
                                Get a Custom Quote
                            </button>
                        </div>

                        {/* Quote Modal */}
                        {quoteOpen && (
                            <div
                                className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/50 backdrop-blur-sm"
                                onClick={() => setQuoteOpen(false)}
                                role="dialog"
                                aria-modal="true"
                                aria-label="Get a custom quote"
                            >
                                <div
                                    className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[14px]"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <QuoteForm
                                        productName={data.name}
                                        onClose={() => setQuoteOpen(false)}
                                    />
                                </div>
                            </div>
                        )}

                        <p className="text-center text-[13px] text-desc mt-3">
                            Need a custom size, design or finish? Request
                            personalized pricing.
                        </p>
                    </div>
                </div>

                {/* Bottom Feature Strip */}
                <div className="mt-12 pt-6 border-t border-RC_border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Item 1 */}
                    <div className="flex items-center gap-4 lg:border-r lg:border-RC_border pr-4">
                        <div className="text-RC_Green flex-shrink-0">
                            <HiOutlineCube size={40} />
                        </div>
                        <div>
                            <p className="text-sm text-desc">Low minimum</p>
                            <p className="text-base font-bold text-primary">
                                From 100 boxes
                            </p>
                        </div>
                    </div>

                    {/* Item 2 */}
                    <div className="flex items-center gap-4 lg:border-r lg:border-RC_border lg:pl-4 pr-4">
                        <div className="text-RC_Green flex-shrink-0">
                            <HiOutlineCube size={40} />
                        </div>
                        <div>
                            <p className="text-sm text-desc">See your box</p>
                            <p className="text-base font-bold text-primary">
                                Free 3D mockup
                            </p>
                        </div>
                    </div>

                    {/* Item 3 */}
                    <div className="flex items-center gap-4 lg:border-r lg:border-RC_border lg:pl-4 pr-4">
                        <div className="text-RC_Green flex-shrink-0">
                            <LuTimer size={40} />
                        </div>
                        <div>
                            <p className="text-sm text-desc">6–8 Days</p>
                            <p className="text-base font-bold text-primary">
                                Turnaround
                            </p>
                        </div>
                    </div>

                    {/* Item 4 */}
                    <div className="flex items-center gap-4 lg:pl-4">
                        <div className="text-RC_Green flex-shrink-0">
                            <HiOutlineTruck size={40} />
                        </div>
                        <div>
                            <p className="text-sm text-desc">Free shipping</p>
                            <p className="text-base font-bold text-primary">
                                US-wide
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProBanner;