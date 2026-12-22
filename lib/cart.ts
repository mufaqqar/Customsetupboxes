export type CartItem = {
    slug: string;
    name: string;
    image: string;
    price: string;
    category: string;
    quantity: number;
};

export const CART_STORAGE_KEY = "customsetupboxes_cart_v1";

/** Parse a displayed price like "$0.85" or "TBD" into a number, if possible. */
export function cartItemPrice(item: CartItem): number | null {
    const match = item.price.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
    if (!match) return null;
    const value = Number.parseFloat(match[0]);
    return Number.isFinite(value) ? value : null;
}

export function formatCartTotal(amount: number): string {
    return `$${amount.toFixed(2)}`;
}
