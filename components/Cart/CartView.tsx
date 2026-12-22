"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiShoppingBag, FiTrash2 } from "react-icons/fi";
import { useCart } from "./CartProvider";
import { cartItemPrice, formatCartTotal, type CartItem } from "@/lib/cart";

function lineTotal(item: CartItem): string | null {
    const price = cartItemPrice(item);
    return price === null ? null : formatCartTotal(price * item.quantity);
}

export default function CartView() {
    const { items, count, hydrated, updateQuantity, removeItem, clearCart } =
        useCart();

    if (!hydrated || items.length === 0) {
        return (
            <div className="mx-auto flex max-w-[680px] flex-col items-center rounded-[18px] border border-RC_border bg-background px-6 py-12 text-center">
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FiShoppingBag size={26} />
                </span>

                <h2 className="text-2xl font-extrabold text-primary">
                    Your cart is empty
                </h2>

                <p className="mt-3 max-w-[440px] text-sm leading-6 text-desc">
                    Browse our product catalogue to find a box style, then request a
                    quote with your dimensions, quantity and artwork. Our team replies
                    with pricing and a digital proof.
                </p>

                <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                        href="/products"
                        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-7 text-sm font-semibold text-white transition hover:bg-prim_hovr sm:w-auto"
                    >
                        Browse Products <FiArrowRight size={12} />
                    </Link>

                    <Link
                        href="/request-quote"
                        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-primary bg-transparent px-7 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white sm:w-auto"
                    >
                        Request a Quote
                    </Link>
                </div>
            </div>
        );
    }

    const pricedItems = items
        .map((item) => ({ item, price: cartItemPrice(item) }))
        .filter((entry): entry is { item: CartItem; price: number } => entry.price !== null);
    const subtotal = pricedItems.reduce(
        (total, { item, price }) => total + price * item.quantity,
        0,
    );

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-extrabold text-primary">
                        Cart Items ({count})
                    </h2>
                    <button
                        type="button"
                        onClick={clearCart}
                        className="text-xs font-semibold text-desc underline transition hover:text-primary"
                    >
                        Clear cart
                    </button>
                </div>

                {items.map((item) => (
                    <div
                        key={item.slug}
                        className="flex flex-col gap-4 rounded-[18px] border border-RC_border bg-background p-4 sm:flex-row sm:items-center"
                    >
                        <Link
                            href={`/product/${item.slug}`}
                            className="relative h-28 w-full shrink-0 overflow-hidden rounded-[12px] bg-[#f0f1f6] sm:h-24 sm:w-28"
                        >
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="120px"
                                className="object-cover"
                            />
                        </Link>

                        <div className="min-w-0 flex-1">
                            <span className="text-[11px] font-semibold uppercase tracking-wide text-RC_Green">
                                {item.category}
                            </span>
                            <Link href={`/product/${item.slug}`}>
                                <h3 className="mt-1 text-base font-bold text-primary hover:text-prim_hovr">
                                    {item.name}
                                </h3>
                            </Link>
                            <p className="mt-1 text-xs text-desc">
                                Starting from {item.price}
                            </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                            <div className="flex items-center rounded-md border border-RC_border bg-white">
                                <button
                                    type="button"
                                    onClick={() =>
                                        updateQuantity(item.slug, item.quantity - 1)
                                    }
                                    aria-label={`Decrease quantity of ${item.name}`}
                                    className="h-9 w-9 text-lg font-semibold text-primary hover:bg-background"
                                >
                                    −
                                </button>
                                <span className="min-w-8 text-center text-sm font-semibold text-primary">
                                    {item.quantity}
                                </span>
                                <button
                                    type="button"
                                    onClick={() =>
                                        updateQuantity(item.slug, item.quantity + 1)
                                    }
                                    aria-label={`Increase quantity of ${item.name}`}
                                    className="h-9 w-9 text-lg font-semibold text-primary hover:bg-background"
                                >
                                    +
                                </button>
                            </div>

                            <div className="flex items-center gap-3">
                                {lineTotal(item) && (
                                    <span className="text-sm font-bold text-primary">
                                        {lineTotal(item)}
                                    </span>
                                )}
                                <button
                                    type="button"
                                    onClick={() => removeItem(item.slug)}
                                    aria-label={`Remove ${item.name}`}
                                    className="text-desc transition hover:text-rose-600"
                                >
                                    <FiTrash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <aside className="h-fit rounded-[18px] border border-RC_border bg-background p-6">
                <h3 className="text-lg font-extrabold text-primary">
                    Order Summary
                </h3>

                <div className="mt-4 flex items-center justify-between text-sm text-desc">
                    <span>Items</span>
                    <span>{count}</span>
                </div>

                {pricedItems.length === items.length && (
                    <div className="mt-3 flex items-center justify-between border-t border-RC_border pt-3 text-base font-bold text-primary">
                        <span>Estimated starting total</span>
                        <span>{formatCartTotal(subtotal)}</span>
                    </div>
                )}

                <p className="mt-3 text-xs leading-5 text-desc">
                    Custom packaging is quoted per project. Send your cart with a quote
                    request and our team will confirm final pricing, dimensions and
                    artwork.
                </p>

                <Link
                    href="/request-quote"
                    className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-white transition hover:bg-prim_hovr"
                >
                    Request a Quote <FiArrowRight size={12} />
                </Link>

                <Link
                    href="/products"
                    className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-md border border-primary text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
                >
                    Continue Shopping
                </Link>
            </aside>
        </div>
    );
}
