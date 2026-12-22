# Custom Setup Boxes

Next.js storefront for Custom Setup Boxes. Content (products, product categories
and blog posts) is served by **WordPress as a headless CMS** through GraphQL.

## Stack

- Next.js 16 (App Router, Cache Components, Partial Prefetching)
- React 19 + Tailwind CSS 4
- WordPress + WPGraphQL (custom post type `Product`, taxonomy `ProductCategory`)
- WPGraphQL for ACF for product/category fields

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in WORDPRESS_API_URL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without `WORDPRESS_API_URL` the site runs on the seed content in `data/*.ts`,
so local development never depends on a live WordPress instance.

## WordPress setup

1. Install and activate:
   - [WPGraphQL](https://www.wpgraphql.com/) — exposes `/graphql`
   - [WPGraphQL for ACF](https://www.wpgraphql.com/docs/acf/) — exposes ACF field groups
   - ACF (or Secure Custom Fields) with field groups on the `Product` CPT
     (`productDetails`: `startingPrice`, `shortDescription`) and the
     `ProductCategory` taxonomy (`categoryDetail`: `categoryImage`)
2. Register the `product` CPT (`graphql_single_name: "Product"`,
   `graphql_plural_name: "Products"`, `show_in_graphql: true`, supports
   `title`, `editor`, `excerpt`, `thumbnail`) and the `product-category`
   taxonomy (`graphql_single_name: "ProductCategory"`,
   `graphql_plural_name: "ProductCategories"`, `show_in_graphql: true`).
3. Enable **Show in GraphQL** on each ACF field group and field, and make sure
   the product's featured image and assigned category are set in WP Admin.
4. Make sure the GraphQL endpoint is reachable from the Next.js server
   (`https://cms.example.com/graphql`), and set `WORDPRESS_API_URL` in
   `.env.local`. If the endpoint is protected, add the full auth header to
   `WORDPRESS_AUTH_HEADER` (Application Password → `Basic ...`, or JWT →
   `Bearer ...`).
5. Blog posts use core WordPress posts. Set a featured image and categories so
   the cards have an image and label. If no published posts (or no post body)
   exist in WordPress yet, `/blog` and `/blog/[slug]` fall back to the
   hardcoded articles in `data/Blogs.ts` using the same layout; WordPress
   content takes over automatically as soon as you publish posts.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `WORDPRESS_API_URL` | yes (for CMS mode) | GraphQL endpoint |
| `WORDPRESS_AUTH_HEADER` | no | Full `Authorization` header value |
| `WORDPRESS_SITE_URL` | no | Extra host to whitelist for `next/image` |
| `WORDPRESS_IMAGE_HOSTS` | no | Comma-separated extra image hosts |
| `WORDPRESS_REVALIDATE_SECRET` | no | Secret for the revalidation webhook |

## Data layer

All WordPress access lives in `lib/wordpress/`:

| File | Responsibility |
| --- | --- |
| `queries.ts` | GraphQL documents (WPGraphQL `Product` CPT, `ProductCategory` taxonomy, ACF, posts) |
| `client.ts` | `wpQuery()` — fetch + cache + error handling |
| `types.ts` | GraphQL response types |
| `mappers.ts` | WordPress → app models (`Product`, `Category`, `BlogPost`) |
| `products.ts` | `getProducts`, `getProduct`, `getRelatedProducts` |
| `categories.ts` | `getCategories`, `getCategory`, `getCategoryPage` |
| `blog.ts` | `getBlogPosts`, `getBlogPost`, `getRelatedBlogPosts` |

Pages import from `@/lib/wordpress`, never from the seed data directly:

```tsx
import { getProducts } from "@/lib/wordpress";

export default async function Page() {
  const products = await getProducts();
  // ...
}
```

Cached results are tagged with `wp:products`, `wp:categories`, `wp:posts`
plus per-entity tags (`wp:product:<slug>`, …). Data is cached for minutes with
Cache Components and revalidated on demand.

### On-demand revalidation

`POST /api/revalidate` accepts:

```http
x-webhook-secret: <WORDPRESS_REVALIDATE_SECRET>
Content-Type: application/json

{ "tags": ["wp:products", "wp:product:corrugated-mailer-boxes"] }
```

Omit the body to purge all WordPress tags. Wire this to a WordPress hook
(`save_post`, `edited_term`, etc.) so edits appear without a redeploy.

## Scripts

```bash
npm run dev     # start dev server
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```
