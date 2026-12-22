"use client";

import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import type { Product } from "@/data/Products";
import { CART_STORAGE_KEY, type CartItem } from "@/lib/cart";

type CartContextValue = {
    items: CartItem[];
    count: number;
    hydrated: boolean;
    addItem: (
        product: Pick<
            Product,
            "slug" | "name" | "image" | "startingPrice" | "category"
        >,
    ) => void;
    removeItem: (slug: string) => void;
    updateQuantity: (slug: string, quantity: number) => void;
    clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const EMPTY_ITEMS: CartItem[] = [];
const CART_EVENT = "customsetupboxes:cart-change";

let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_ITEMS;

function parseCart(raw: string | null): CartItem[] {
    if (!raw) return EMPTY_ITEMS;

    try {
        const parsed: unknown = JSON.parse(raw);

        if (!Array.isArray(parsed)) return EMPTY_ITEMS;

        return parsed.filter(
            (item): item is CartItem =>
                typeof item === "object" &&
                item !== null &&
                typeof (item as CartItem).slug === "string" &&
                typeof (item as CartItem).name === "string" &&
                typeof (item as CartItem).quantity === "number",
        );
    } catch {
        return EMPTY_ITEMS;
    }
}

function getSnapshot(): CartItem[] {
    const raw =
        typeof window === "undefined"
            ? null
            : window.localStorage.getItem(CART_STORAGE_KEY);

    if (raw !== cachedRaw) {
        cachedRaw = raw;
        cachedItems = parseCart(raw);
    }

    return cachedItems;
}

function writeCart(items: CartItem[]) {
    cachedItems = items;
    cachedRaw = JSON.stringify(items);

    try {
        window.localStorage.setItem(CART_STORAGE_KEY, cachedRaw);
    } catch {
        // Ignore storage quota / privacy mode errors.
    }

    window.dispatchEvent(new Event(CART_EVENT));
}

function subscribe(callback: () => void): () => void {
    window.addEventListener("storage", callback);
    window.addEventListener(CART_EVENT, callback);
    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(CART_EVENT, callback);
    };
}

function getServerSnapshot(): CartItem[] {
    return EMPTY_ITEMS;
}

function subscribeHydration(): () => void {
    return () => {};
}

function getHydrationSnapshot(): boolean {
    return true;
}

function getServerHydrationSnapshot(): boolean {
    return false;
}

export function CartProvider({ children }: { children: ReactNode }) {
    const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const hydrated = useSyncExternalStore(
        subscribeHydration,
        getHydrationSnapshot,
        getServerHydrationSnapshot,
    );

    const addItem = useCallback(
        (
            product: Pick<
                Product,
                "slug" | "name" | "image" | "startingPrice" | "category"
            >,
        ) => {
            const current = getSnapshot();
            const existing = current.find((item) => item.slug === product.slug);

            if (existing) {
                writeCart(
                    current.map((item) =>
                        item.slug === product.slug
                            ? {
                                  ...item,
                                  quantity: Math.min(item.quantity + 1, 99),
                              }
                            : item,
                    ),
                );
                return;
            }

            writeCart([
                ...current,
                {
                    slug: product.slug,
                    name: product.name,
                    image: product.image,
                    price: product.startingPrice,
                    category: product.category,
                    quantity: 1,
                },
            ]);
        },
        [],
    );

    const removeItem = useCallback((slug: string) => {
        writeCart(getSnapshot().filter((item) => item.slug !== slug));
    }, []);

    const updateQuantity = useCallback((slug: string, quantity: number) => {
        const current = getSnapshot();

        writeCart(
            quantity <= 0
                ? current.filter((item) => item.slug !== slug)
                : current.map((item) =>
                      item.slug === slug
                          ? {
                                ...item,
                                quantity: Math.min(Math.floor(quantity), 99),
                            }
                          : item,
                  ),
        );
    }, []);

    const clearCart = useCallback(() => writeCart([]), []);

    const count = useMemo(
        () => items.reduce((total, item) => total + item.quantity, 0),
        [items],
    );

    const value = useMemo(
        () => ({
            items,
            count,
            hydrated,
            addItem,
            removeItem,
            updateQuantity,
            clearCart,
        }),
        [items, count, hydrated, addItem, removeItem, updateQuantity, clearCart],
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }

    return context;
}
