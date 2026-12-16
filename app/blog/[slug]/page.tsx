import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowRight, FiChevronRight } from "react-icons/fi";
import CTA from "@/components/Home/CTA";
import { getBlogPost, getBlogPosts, getRelatedBlogPosts } from "@/lib/wordpress";
import { absoluteUrl, siteConfig } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  const title = post.title;
  const description = post.excerpt;
  const url = absoluteUrl(`/blog/${post.slug}`);
  const image = post.image || siteConfig.ogImage;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      type: "article",
      images: [{ url: image, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) return notFound();

  const related = await getRelatedBlogPosts(slug);
  const url = absoluteUrl(`/blog/${post.slug}`);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image ? [absoluteUrl(post.image)] : undefined,
    mainEntityOfPage: url,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/logonew.png"),
      },
    },
  };

  return (
    <main className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <section className="bg-background">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10 py-10 md:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-sm text-primary"
          >
            <Link href="/" className="transition hover:text-prim_hovr">
              Home
            </Link>

            <FiChevronRight size={13} />

            <Link href="/blog" className="transition hover:text-prim_hovr">
              Blog
            </Link>

            <FiChevronRight size={13} />

            <span className="max-w-full truncate font-medium">{post.title}</span>
          </nav>

          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
            <span className="text-RC_Green">{post.category}</span>
            <span className="text-RC_border">•</span>
            <span className="font-medium normal-case text-desc">{post.date}</span>
          </div>

          <h1 className="mb-6 max-w-[900px] text-[30px] leading-[1.18] font-extrabold tracking-tight text-primary sm:text-[38px]">
            {post.title}
          </h1>

          <p className="max-w-[820px] text-base leading-[26px] text-desc">{post.excerpt}</p>
        </div>
      </section>

      <section className="pb-10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[#f0f1f6]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1100px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-14">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
          <article className="mx-auto max-w-[840px] space-y-9">
            {post.contentHtml ? (
              <div
                className="wp-content"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />
            ) : (
              post.sections.map((section, index) => (
                <div key={section.heading ?? index}>
                  {section.heading && (
                    <h2 className="mb-3 text-xl font-extrabold leading-tight text-primary md:text-2xl">
                      {section.heading}
                    </h2>
                  )}

                  <div className="space-y-3">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[15px] leading-[27px] text-desc"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))
            )}

            <div className="rounded-[12px] border border-RC_border bg-background p-6">
              <h2 className="mb-2 text-lg font-bold text-primary">
                Need help choosing packaging?
              </h2>
              <p className="mb-4 text-sm leading-6 text-desc">
                Send us your product dimensions and quantity and we will recommend a
                box style, material and finish with pricing.
              </p>
              <Link
                href="/request-quote"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-white transition hover:bg-prim_hovr"
              >
                Request a Quote <FiArrowRight size={12} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-10 md:py-14">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-primary md:text-[32px]">
              Related Articles
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex min-w-0 items-center gap-4 rounded-[14px] border border-RC_border bg-white p-3 transition hover:shadow-[0_10px_26px_rgb(56,56,130,0.12)]"
                >
                  <span className="relative block h-20 w-24 shrink-0 overflow-hidden rounded-[10px] bg-[#f0f1f6]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="96px"
                      className="object-cover object-center"
                    />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-snug text-primary group-hover:text-prim_hovr">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[11px] text-desc">
                      {item.category}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
    </main>
  );
}
