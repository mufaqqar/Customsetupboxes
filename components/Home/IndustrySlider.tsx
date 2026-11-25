'use client'

import CategoryBox from '../Category/CategoryBox'

const IndustryGrid = () => {
    // Hardcoded data to match the image content exactly as requested
    const categories = [
        { title: 'Readymade Packaging Boxes', count: '49 Products', slug: 'readymade-boxes' },
        { title: 'Custom Printed Boxes', count: '43 Products', slug: 'custom-printed-boxes' },
        { title: 'Shoe Boxes', count: '14 Products', slug: 'shoe-boxes' }
    ]

    return (
        <section className='py-16 bg-[#f2f9f1]'>
            <div className='max-w-[1400px] mx-auto px-5 sm:px-10'>
                {/* Header Section */}
                <div className='w-full text-center mb-12'>
                    <h2 className='text-3xl md:text-[40px] font-bold leading-tight text-primary mb-4'>
                        Our Packaging Products
                    </h2>
                    <p className='mx-auto max-w-4xl text-base md:text-lg text-desc'>
                        From custom boxes to plain, brown boxes to white, cartons to small e-commerce packaging, we have it all. Ensure safe & secure product delivery by choosing Dabby Wala's premium corrugated & plastic packaging solutions.
                    </p>
                </div>

                {/* 3-Column Grid */}
                <div className='grid md:grid-cols-3 grid-cols-1 gap-6'>
                    {categories.map((cat, index) => (
                        // Passing the custom text as props to override the default data
                        <CategoryBox 
                            key={index} 
                            slug={cat.slug} 
                            customTitle={cat.title} 
                            customDesc={cat.count} 
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default IndustryGrid