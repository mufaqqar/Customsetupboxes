/**
 * GraphQL documents for WPGraphQL (custom post type "Product", taxonomy
 * "ProductCategory" and WPGraphQL for ACF) plus core WordPress blog posts.
 */

const PRODUCT_FIELDS = /* GraphQL */ `
    databaseId
    slug
    title
    excerpt
    content
    featuredImage {
        node {
            sourceUrl
            altText
        }
    }
    productCategories(first: 10) {
        nodes {
            name
            slug
        }
    }
    productDetails {
        startingPrice
        shortDescription
        productGallery {
            nodes {
                sourceUrl
                altText
            }
        }
    }
`;

export const PRODUCTS_QUERY = /* GraphQL */ `
    query Products($first: Int = 100) {
        products(first: $first) {
            nodes {
                ${PRODUCT_FIELDS}
            }
        }
    }
`;

export const PRODUCT_BY_SLUG_QUERY = /* GraphQL */ `
    query ProductBySlug($slug: ID!) {
        product(id: $slug, idType: SLUG) {
            ${PRODUCT_FIELDS}
        }
    }
`;

const CATEGORY_FIELDS = /* GraphQL */ `
    databaseId
    slug
    name
    description
    categoryDetail {
        categoryImage {
            node {
                sourceUrl
                altText
            }
        }
    }
    products(first: 100) {
        nodes {
            databaseId
        }
    }
`;

export const CATEGORIES_QUERY = /* GraphQL */ `
    query ProductCategories($first: Int = 100) {
        productCategories(first: $first) {
            nodes {
                ${CATEGORY_FIELDS}
            }
        }
    }
`;

export const CATEGORY_BY_SLUG_QUERY = /* GraphQL */ `
    query ProductCategoryBySlug($slug: ID!) {
        productCategory(id: $slug, idType: SLUG) {
            ${CATEGORY_FIELDS}
        }
    }
`;

const POST_FIELDS = /* GraphQL */ `
    databaseId
    slug
    title
    excerpt
    content
    date
    featuredImage {
        node {
            sourceUrl
            altText
        }
    }
    categories(first: 1) {
        nodes {
            name
            slug
        }
    }
`;

export const POSTS_QUERY = /* GraphQL */ `
    query Posts($first: Int = 100) {
        posts(first: $first, where: { status: PUBLISH }) {
            nodes {
                ${POST_FIELDS}
            }
        }
    }
`;

export const POST_BY_SLUG_QUERY = /* GraphQL */ `
    query PostBySlug($slug: ID!) {
        post(id: $slug, idType: SLUG) {
            ${POST_FIELDS}
        }
    }
`;
