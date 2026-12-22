import type { BlogPost } from "@/data/Blogs";
import type { Category } from "@/data/Categories";
import type { GalleryImage, Product } from "@/data/Products";
import type { WpPost, WpProduct, WpProductCategory } from "./types";

/** Used when a WordPress entity has no featured image. */
export const FALLBACK_IMAGE = "/images/p2.jpg";

const NAMED_ENTITIES: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: " ",
    hellip: "…",
    mdash: "—",
    ndash: "–",
    rsquo: "’",
    lsquo: "‘",
    ldquo: "“",
    rdquo: "”",
};

/** Decode the HTML entities WordPress returns in titles and excerpts. */
export function decodeHtml(value?: string | null): string {
    if (!value) return "";

    return value
        .replace(/&#(\d+);/g, (_, code: string) =>
            String.fromCodePoint(Number.parseInt(code, 10)),
        )
        .replace(/&#x([0-9a-f]+);/gi, (_, code: string) =>
            String.fromCodePoint(Number.parseInt(code, 16)),
        )
        .replace(/&([a-z]+);/gi, (entity, name: string) => {
            return NAMED_ENTITIES[name.toLowerCase()] ?? entity;
        });
}

/** Turn a WordPress HTML string into plain text for cards and metadata. */
export function stripHtml(value?: string | null): string {
    if (!value) return "";

    return decodeHtml(value.replace(/<[^>]*>/g, " "))
        .replace(/\s+/g, " ")
        .trim();
}

export function formatPrice(value?: string | null): string {
    if (!value) return "TBD";

    const trimmed = stripHtml(value);

    if (!trimmed) return "TBD";
    if (/[$€£¥]/.test(trimmed)) return trimmed;

    const numeric = Number.parseFloat(trimmed.replace(/,/g, ""));

    if (Number.isNaN(numeric)) return trimmed;

    return `$${numeric.toFixed(2)}`;
}

export function formatDate(value?: string | null): string {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    return new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
    }).format(date);
}

export function mapProduct(node: WpProduct): Product {
    const primaryCategory = node.productCategories?.nodes?.[0];
    const featuredImage = node.featuredImage?.node?.sourceUrl;
    const name = decodeHtml(node.title);

    // Featured image first, followed by the ACF productGallery (deduplicated).
    const galleryItems: GalleryImage[] = [];
    const seen = new Set<string>();

    const candidates = [
        node.featuredImage?.node ?? null,
        ...(node.productDetails?.productGallery?.nodes ?? []),
    ];

    for (const image of candidates) {
        const src = image?.sourceUrl?.trim();

        if (!src || seen.has(src)) continue;

        seen.add(src);
        galleryItems.push({ src, alt: decodeHtml(image?.altText) || name });
    }

    return {
        slug: node.slug,
        name,
        category: decodeHtml(primaryCategory?.name) || "Custom Boxes",
        trace: primaryCategory?.slug
            ? `/category/${primaryCategory.slug}`
            : "/products",
        image: featuredImage || FALLBACK_IMAGE,
        startingPrice: formatPrice(node.productDetails?.startingPrice),
        description:
            stripHtml(
                node.productDetails?.shortDescription ||
                    node.excerpt ||
                    node.content,
            ) || "Custom packaging manufactured to your exact dimensions.",
        gallery: galleryItems.length
            ? galleryItems.map((item) => item.src)
            : undefined,
        galleryItems: galleryItems.length ? galleryItems : undefined,
    };
}

export function mapCategory(
    node: WpProductCategory,
    startingPrice = "TBD",
): Category {
    const name = decodeHtml(node.name);
    const shortName = name.replace(/^Custom\s+/i, "");

    return {
        slug: node.slug,
        name,
        shortName: shortName || name,
        description:
            stripHtml(node.description) ||
            `Custom ${shortName.toLowerCase()} manufactured to your exact dimensions.`,
        image: node.categoryDetail?.categoryImage?.node?.sourceUrl || FALLBACK_IMAGE,
        startingPrice,
        productCount: node.products?.nodes?.length ?? 0,
    };
}

export function mapBlogPost(node: WpPost): BlogPost {
    const title = decodeHtml(node.title);
    const content = node.content ?? "";
    const excerpt = stripHtml(node.excerpt);

    return {
        slug: node.slug,
        title,
        category: decodeHtml(node.categories?.nodes?.[0]?.name) || "Packaging",
        date: formatDate(node.date),
        image: node.featuredImage?.node?.sourceUrl || FALLBACK_IMAGE,
        excerpt: excerpt || stripHtml(content).slice(0, 220),
        sections: [],
        contentHtml: content || undefined,
    };
}
