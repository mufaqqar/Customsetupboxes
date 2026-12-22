import type { GalleryImage, Product } from "@/data/Products";
import { Products as seedProducts } from "@/data/Products";
import { wpQuery } from "./client";
import { WP_TAGS } from "./config";
import { mapProduct } from "./mappers";
import { PRODUCTS_QUERY, PRODUCT_BY_SLUG_QUERY } from "./queries";
import type { ProductBySlugData, ProductsData, WpProduct } from "./types";

/**
 * Products
 *
 * When `WORDPRESS_API_URL` is set these come from the WPGraphQL "Product" CPT
 * (with ACF fields). Otherwise (or if WordPress is unreachable) the bundled
 * seed products keep the site working.
 */

/** WordPress values win; missing images and prices borrow the matching seed. */
function mapWithSeedFallback(node: WpProduct): Product {
    const product = mapProduct(node);
    const seed = seedProducts.find((item) => item.slug === node.slug);
    const hasFeaturedImage = Boolean(node.featuredImage?.node?.sourceUrl);
    const image =
        (hasFeaturedImage ? product.image : seed?.image) || product.image;

    let items: GalleryImage[] = product.galleryItems ?? [];

    if (!seed) {
        if (items.length === 0) {
            items = [{ src: image, alt: product.name }];
        }
    } else if (items.length === 0) {
        // No featured image and no ACF gallery in WordPress: use seed gallery.
        items = seed.gallery?.length
            ? seed.gallery.map((src) => ({ src, alt: product.name }))
            : [{ src: image, alt: product.name }];
    } else if (!hasFeaturedImage && !items.some((item) => item.src === image)) {
        // ACF gallery exists but the featured image is missing: show it first.
        items = [{ src: image, alt: product.name }, ...items];
    }

    return {
        ...product,
        image,
        startingPrice: node.productDetails?.startingPrice
            ? product.startingPrice
            : (seed?.startingPrice ?? product.startingPrice),
        galleryItems: items,
        gallery: items.map((item) => item.src),
    };
}

export async function getProducts(): Promise<Product[]> {
    const data = await wpQuery<ProductsData>(
        PRODUCTS_QUERY,
        { first: 100 },
        [WP_TAGS.products],
    );

    const nodes = data?.products?.nodes;

    if (!nodes) return seedProducts;

    return nodes
        .filter((node) => Boolean(node?.slug))
        .map(mapWithSeedFallback);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
    const data = await wpQuery<ProductBySlugData>(
        PRODUCT_BY_SLUG_QUERY,
        { slug },
        [WP_TAGS.products, WP_TAGS.product(slug)],
    );

    if (data === null) {
        return seedProducts.find((product) => product.slug === slug);
    }

    return data.product ? mapWithSeedFallback(data.product) : undefined;
}

export async function getRelatedProducts(
    slug: string,
    limit = 4,
): Promise<Product[]> {
    const products = await getProducts();

    return products
        .filter((product) => product.slug !== slug)
        .slice(0, limit);
}
