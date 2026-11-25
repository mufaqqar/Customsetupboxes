import Link from 'next/link'
import React from 'react'
import { Products } from '@/data/Products'
import ProductBox from '../Product/ProductBox'
import Image from 'next/image' // Assuming you need Image for the custom layout

const FeaturedProducts = () => {
    const items = Products.slice(0, 8) // Changed to 4 to match the image grid perfectly

    return (
        <section className='py-16'>
            <div className='max-w-[1400px] mx-auto px-5 sm:px-10'>

                {/* Centered Header Section matching the image */}
                <div className='text-center mb-12 max-w-4xl mx-auto'>
                    <h2 className='text-3xl md:text-[40px] font-extrabold leading-tight text-primary mb-4'>
                        Shop Custom Boxes by Type
                    </h2>
                    <p className='text-base sm:text-lg text-desc leading-relaxed'>
                        Box style affects how your product is protected, how it looks on a shelf, and what it costs to ship. Mailers and corrugated suit shipping, tuck and pillow boxes suit lightweight retail, and rigid works when presentation matters most.
                    </p>
                </div>

                {/* 4-Column Grid */}
                <div className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6'>
                    {items.map((product) => (
                        <ProductBox key={product.slug} product={product} view={`grid`} />
                    ))}
                </div>

            </div>
        </section>
    )
}

export default FeaturedProducts