import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import type { CartItem } from "@/lib/cart";
import { sendQuoteEmail, type QuoteFormPayload } from "@/lib/email";

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_BASE64_LENGTH = Math.ceil((MAX_ATTACHMENT_BYTES * 4) / 3);

const REQUIRED_FIELDS: Array<keyof QuoteFormPayload> = [
    "name",
    "email",
    "phone",
    "materials",
    "dimensionUnit",
    "printingSides",
    "cardThickness",
    "lamination",
    "extraFinishing",
];

const ALL_FIELDS: Array<keyof QuoteFormPayload> = [
    ...REQUIRED_FIELDS,
    "length",
    "width",
    "height",
    "companyName",
    "message",
];

function stringField(value: unknown, maxLength = 2000): string {
    return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function parseForm(input: Record<string, unknown>): QuoteFormPayload | null {
    const form = {} as QuoteFormPayload;

    for (const field of ALL_FIELDS) {
        form[field] = stringField(input[field], field === "message" ? 4000 : 200);
    }

    for (const field of REQUIRED_FIELDS) {
        if (!form[field]) return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return null;

    return form;
}

function parseCartItems(input: unknown): CartItem[] {
    if (!Array.isArray(input)) return [];

    return input
        .slice(0, 50)
        .filter((item): item is Record<string, unknown> =>
            typeof item === "object" && item !== null,
        )
        .map((item) => ({
            slug: stringField(item.slug, 200),
            name: stringField(item.name, 200),
            image: stringField(item.image, 1000),
            price: stringField(item.price, 60),
            category: stringField(item.category, 200),
            quantity: Math.max(
                1,
                Math.min(99, Math.floor(Number(item.quantity) || 1)),
            ),
        }))
        .filter((item) => item.slug && item.name);
}

function parseAttachment(input: unknown) {
    if (!input || typeof input !== "object") return null;

    const raw = input as Record<string, unknown>;
    const name = stringField(raw.name, 120);
    const contentType = stringField(raw.contentType, 120);
    const contentBase64 =
        typeof raw.contentBase64 === "string"
            ? raw.contentBase64.replace(/\s+/g, "")
            : "";

    if (!name || !contentBase64 || contentBase64.length > MAX_BASE64_LENGTH) {
        return null;
    }

    return { name, contentType, contentBase64 };
}

function createReference(): string {
    const now = new Date();
    const date = [
        now.getUTCFullYear(),
        String(now.getUTCMonth() + 1).padStart(2, "0"),
        String(now.getUTCDate()).padStart(2, "0"),
    ].join("");
    const suffix = randomBytes(2).toString("hex").toUpperCase();

    return `Q-${date}-${suffix}`;
}

/** Accepts a quote request, emails the details, and returns a reference. */
export async function POST(request: Request) {
    let body: Record<string, unknown>;

    try {
        const parsed: unknown = await request.json();

        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            return NextResponse.json(
                { ok: false, error: "Invalid request body." },
                { status: 400 },
            );
        }

        body = parsed as Record<string, unknown>;
    } catch {
        return NextResponse.json(
            { ok: false, error: "Invalid JSON body." },
            { status: 400 },
        );
    }

    const form = parseForm(body);

    if (!form) {
        return NextResponse.json(
            {
                ok: false,
                error:
                    "Please complete all required fields and enter a valid email address.",
            },
            { status: 400 },
        );
    }

    const reference = createReference();
    const result = await sendQuoteEmail({
        reference,
        form,
        cartItems: parseCartItems(body.cartItems),
        attachment: parseAttachment(body.attachment),
    });

    if (result.transport !== "none" && !result.emailSent) {
        return NextResponse.json(
            {
                ok: false,
                reference,
                error: "We could not send your quote request right now. Please try again.",
            },
            { status: 502 },
        );
    }

    return NextResponse.json({
        ok: true,
        reference,
        emailSent: result.emailSent,
    });
}
