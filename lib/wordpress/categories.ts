import type { Category } from "@/data/Categories";
import {
    Categories as seedCategories,
    getCategory as getSeedCategory,
} from "@/data/Categories";
import type { Product } from "@/data/Products";
import { Products as seedProducts } from "@/data/Products";
import { wpQuery } from "./client";
import { WP_TAGS } from "./config";
import { mapCategory } from "./mappers";
import { getProducts } from "./products";
import { CATEGORIES_QUERY, CATEGORY_BY_SLUG_QUERY } from "./queries";
import type {
    CategoriesData,
    CategoryBySlugData,
    WpProductCategory,
} from "./types";

/** WordPress terms win; missing ACF imagery/pricing borrows the matching seed. */
function withSeedFallback(
    category: Category,
    node: WpProductCategory,
    startingPrice?: string,
): Category {
    const seed = getSeedCategory(node.slug);

    return {
        ...category,
        description:
            node.description?.trim() || seed?.description || category.description,
        image:
            node.categoryDetail?.categoryImage?.node?.sourceUrl ||
            seed?.image ||
            category.image,
        startingPrice:
            startingPrice && startingPrice !== "TBD"
                ? startingPrice
                : seed?.startingPrice || category.startingPrice,
    };
}

export async function getCategories(): Promise<Category[]> {
    const data = await wpQuery<CategoriesData>(
        CATEGORIES_QUERY,
        { first: 100 },
        [WP_TAGS.categories],
    );

    const nodes = (data?.productCategories?.nodes ?? []).filter((node) =>
        Boolean(node?.slug),
    );

    if (nodes.length === 0) return seedCategories;

    return nodes.map((node) =>
        withSeedFallback(mapCategory(node), node),
    );
}

export async function getCategory(slug: string): Promise<Category | undefined> {
    const result = await getCategoryPage(slug);

    return result?.category;
}

/**
 * Category page data: the term plus its products. Products are filtered from
 * the cached product list by their category link, which keeps this working
 * regardless of the taxonomy connection args.
 */
export async function getCategoryPage(
    slug: string,
): Promise<{ category: Category; products: Product[] } | undefined> {
    const [data, allProducts] = await Promise.all([
        wpQuery<CategoryBySlugData>(
            CATEGORY_BY_SLUG_QUERY,
            { slug },
            [WP_TAGS.categories, WP_TAGS.category(slug)],
        ),
        getProducts(),
    ]);

    const categoryProducts = allProducts.filter(
        (product) => product.trace === `/category/${slug}`,
    );

    const seed = getSeedCategory(slug);
    const node = data?.productCategory;

    if (data === null || !node) {
        if (!seed) return undefined;

        const fallbackProducts =
            categoryProducts.length > 0
                ? categoryProducts
                : seedProducts.slice(0, 8);

        return {
            category: {
                ...seed,
                productCount:
                    categoryProducts.length > 0
                        ? categoryProducts.length
                        : seed.productCount,
            },
            products: fallbackProducts,
        };
    }

    const category = withSeedFallback(
        mapCategory(node, categoryProducts[0]?.startingPrice),
        node,
        categoryProducts[0]?.startingPrice,
    );

    return { category, products: categoryProducts };
}
