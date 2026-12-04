# Custom Setup Boxes

Next.js storefront for Custom Setup Boxes. Content (products, product categories
and blog posts) is served by **WordPress as a headless CMS** through GraphQL.

## Stack

- Next.js 16 (App Router, Cache Components, Partial Prefetching)
- React 19 + Tailwind CSS 4
- WordPress + WPGraphQL
- WooCommerce + WPGraphQL for WooCommerce (WooGraphQL) for products/categories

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
   - [WPGraphQL for WooCommerce](https://woographql.com/) — products & categories
   - WooCommerce with your products, product categories and prices
2. Make sure the GraphQL endpoint is reachable from the Next.js server
   (`https://cms.example.com/graphql`).
3. If the endpoint is protected, add the full auth header to
   `WORDPRESS_AUTH_HEADER` (Application Password → `Basic ...`, or JWT →
   `Bearer ...`).
4. Blog posts use core WordPress posts. Set a featured image and categories so
   the cards have an image and label.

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
| `queries.ts` | GraphQL documents (products, categories, posts) |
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
plus per-entity tags (`wp:product:<slug>`, …). Data is cached for hours with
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
