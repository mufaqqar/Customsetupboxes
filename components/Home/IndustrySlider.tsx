import CategoryBox from '../Category/CategoryBox'
import { getCategories } from '@/lib/wordpress'
import { Categories as seedCategories } from '@/data/Categories'

// Pick 3 categories statically; their names, images and product counts come
// from WordPress so the numbers update as products are added.
const FEATURED_SLUGS = [
    'corrugated-boxes',
    'mailer-boxes',
    'cosmetic-boxes',
] as const;

const FALLBACK_COUNTS: Record<string, number> = {
    'corrugated-boxes': 49,
    'mailer-boxes': 43,
    'cosmetic-boxes': 14,
};

function countLabel(count: number) {
    return `${count} ${count === 1 ? 'Product' : 'Products'}`;
}

const IndustryGrid = async () => {
    const wpCategories = await getCategories();

    const cards = FEATURED_SLUGS.map((slug) => {
        const fromWp = wpCategories.find((category) => category.slug === slug);

        if (fromWp) {
            return {
                category: fromWp,
                customDesc: countLabel(fromWp.productCount ?? 0),
            };
        }

        // WordPress is unreachable or the term is missing: use seeded content.
        const seed =
            seedCategories.find((category) => category.slug === slug) ||
            seedCategories[0];

        return {
            category: seed,
            customDesc: countLabel(FALLBACK_COUNTS[slug] ?? 0),
        };
    });

    return (
        <section className='py-16 bg-[#f2f9f1]'>
            <div className='max-w-[1400px] mx-auto px-5 sm:px-10'>
                {/* Header Section */}
                <div className='w-full text-center mb-12'>
                    <h2 className='text-3xl md:text-[40px] font-bold leading-tight text-primary mb-4'>
                        Our Packaging Products
                    </h2>
                    <p className='mx-auto max-w-4xl text-base md:text-lg text-desc'>
                        From custom boxes to plain, brown boxes to white, cartons to small e-commerce packaging, we have it all. Ensure safe &apos; secure product delivery by choosing Dabby Wala&apos;s premium corrugated &amp; plastic packaging solutions.
                    </p>
                </div>

                {/* 3-Column Grid */}
                <div className='grid md:grid-cols-3 grid-cols-1 gap-6'>
                    {cards.map(({ category, customDesc }) => (
                        <CategoryBox
                            key={category.slug}
                            category={category}
                            customDesc={customDesc}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default IndustryGrid
