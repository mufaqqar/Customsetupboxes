"use client";

import { useCart } from "./CartProvider";

export default function CartCount() {
    const { count, hydrated } = useCart();

    if (!hydrated || count === 0) return null;

    return (
        <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-white">
            {count}
        </span>
    );
}
