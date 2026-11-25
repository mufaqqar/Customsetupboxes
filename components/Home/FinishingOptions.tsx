'use client'
import Image from 'next/image'

const PremiumFinishesData = [
    { name: "Gold Foil", img: "/images/p1.jpg" },
    { name: "Silver Foil", img: "/images/p2.jpg" },
    { name: "Holographic Foil", img: "/images/p3.jpg" },
    { name: "Rose Gold Foil", img: "/images/p4.jpg" },
    { name: "Copper Foil", img: "/images/p5.jpg" },
    { name: "Soft Touch", img: "/images/p6.jpg" },
    { name: "Matt Lamination", img: "/images/p7.jpg" },
    { name: "Gloss Lamination", img: "/images/p8.jpg" },
    { name: "Aqueous Coating", img: "/images/p9.jpg" },
    { name: "Spot UV", img: "/images/p10.jpg" },
    { name: "Embosing", img: "/images/p11.jpg" },
    { name: "Debosing", img: "/images/p12.jpg" },
    { name: "Varnish", img: "/images/p13.jpg" },
];

const FinishingOptions = () => {
    // Display only 4 items to match the static grid layout of the image
    const displayItems = PremiumFinishesData.slice(0, 4);

    return (
        <section className='pt-16 pb-10 bg-white relative'>
            <div className='max-w-[1400px] mx-auto px-5 sm:px-10'>
                {/* Header Section */}
                <div className='text-center mb-12'>
                    <h2 className='text-3xl md:text-[40px] font-bold leading-tight text-primary mb-4'>
                        Luxury Finishing Options
                    </h2>
                    <p className='mx-auto max-w-4xl text-base md:text-lg text-desc'>
                        Give your packaging a more premium feel with finishes that add depth, texture and shine. Choose from gold and silver foil, holographic effects, spot UV and soft-touch lamination to create a presentation that stands out and feels considered.
                    </p>
                </div>

                {/* 4-Column Grid */}
                <div className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6'>
                    {displayItems.map((item, idx) => (
                        <div key={idx} className='flex flex-col group'>
                            {/* Image Container with white border and shadow */}
                            <div className='bg-white p-2 rounded-2xl border-2 border-gray-100 shadow-sm mb-4 transition-transform duration-300 hover:-translate-y-1'>
                                <div className='relative w-full aspect-square overflow-hidden rounded-xl bg-gray-50'>
                                    <Image 
                                        src={item.img} 
                                        alt={item.name} 
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                        className='object-cover group-hover:scale-105 transition-transform duration-500' 
                                    />
                                </div>
                            </div>
                            {/* Title */}
                            <h3 className='text-xl font-bold text-center text-primary'>
                                {item.name}
                            </h3>
                        </div>
                    ))}
                </div>

                {/* Carousel Dots (Decorative to match image) */}
                <div className='flex justify-center items-center gap-2 mt-10'>
                    <div className='w-3 h-3 rounded-full bg-primary'></div>
                    <div className='w-3 h-3 rounded-full bg-gray-300'></div>
                </div>
            </div>

            {/* Floating Chat Widget */}
            <div className='fixed bottom-10 right-10 bg-white p-4 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-gray-100 max-w-[300px] z-50 hidden md:block'>
                <p className='text-sm text-primary font-medium leading-relaxed'>
                    For Instant price, quotes chat with our professional representative!
                </p>
            </div>
        </section >
    )
}

export default FinishingOptions