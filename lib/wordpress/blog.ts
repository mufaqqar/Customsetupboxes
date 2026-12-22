import type { BlogPost } from "@/data/Blogs";
import { Blogs as seedPosts, getBlog as getSeedBlog } from "@/data/Blogs";
import { wpQuery } from "./client";
import { WP_TAGS } from "./config";
import { mapBlogPost, stripHtml } from "./mappers";
import { POSTS_QUERY, POST_BY_SLUG_QUERY } from "./queries";
import type { PostBySlugData, PostsData, WpPost } from "./types";

/** WordPress posts win; missing featured images borrow the matching seed image. */
function mapWithSeedImage(node: WpPost): BlogPost {
    const post = mapBlogPost(node);

    if (node.featuredImage?.node?.sourceUrl) return post;

    const seed = getSeedBlog(node.slug);

    return seed?.image ? { ...post, image: seed.image } : post;
}

/**
 * Blog posts come from core WordPress posts via WPGraphQL.
 *
 * WordPress content always takes precedence. When the backend is unreachable,
 * has no published posts, or a post has an empty body, the hardcoded articles
 * in `data/Blogs.ts` are used so `/blog` and `/blog/[slug]` keep the same
 * layout and never render blank pages.
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
    const data = await wpQuery<PostsData>(
        POSTS_QUERY,
        { first: 100 },
        [WP_TAGS.posts],
    );

    const nodes = (data?.posts?.nodes ?? []).filter((node) =>
        Boolean(node?.slug),
    );

    if (nodes.length === 0) return seedPosts;

    return nodes.map((node) => {
        const post = mapWithSeedImage(node);
        const seed = getSeedBlog(node.slug);

        return {
            ...post,
            excerpt: post.excerpt || seed?.excerpt || "",
        };
    });
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
    const data = await wpQuery<PostBySlugData>(
        POST_BY_SLUG_QUERY,
        { slug },
        [WP_TAGS.posts, WP_TAGS.post(slug)],
    );

    const seed = getSeedBlog(slug);
    const node = data?.post;

    if (!node) {
        return seed;
    }

    const post = mapWithSeedImage(node);

    // A published WordPress post with an empty body still needs article content.
    if (stripHtml(node.content)) {
        return post;
    }

    return {
        ...seed,
        ...post,
        title: post.title || seed?.title || "",
        category: post.category || seed?.category || "Packaging",
        date: post.date || seed?.date || "",
        excerpt: post.excerpt || seed?.excerpt || "",
        sections: seed?.sections?.length
            ? seed.sections
            : (seedPosts[0]?.sections ?? []),
        contentHtml: undefined,
    };
}

export async function getRelatedBlogPosts(
    slug: string,
    limit = 3,
): Promise<BlogPost[]> {
    const posts = await getBlogPosts();

    return posts.filter((post) => post.slug !== slug).slice(0, limit);
}
