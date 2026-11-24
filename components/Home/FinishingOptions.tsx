'use client'
import Image from 'next/image'
import { useRef } from 'react'
import Slider from 'react-slick'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const FinishingOptions = () => {
    const sliderRef = useRef<Slider>(null)

    const goNext = () => {
        sliderRef.current?.slickNext()
    }

    const goPrev = () => {
        sliderRef.current?.slickPrev()
    }

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        arrows: false, // IMPORTANT: disable default arrows
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            { breakpoint: 768, settings: { slidesToShow: 2 } },
            { breakpoint: 640, settings: { slidesToShow: 1 } }
        ]
    }
    return (
        <section className='pt-16 pb-10'>
            <div className='max-w-[1400px] mx-auto  px-5 sm:px-10'>
                <h2 className='md:text-[32px] text-2xl font-extrabold leading-tight text-primary text-center mb-4'>
                    Luxury Finishing Options
                </h2>
                <p className='mx-auto mt-2 max-w-4/5 text-lg text-desc sm:text-lg text-center'>
                    Give your packaging a more premium feel with finishes that add depth, texture and shine. Choose from gold and silver foil, holographic effects, spot UV and soft-touch lamination to create a presentation that stands out and feels considered.
                </p>
            </div>
            <div className='max-w-[1400px] mx-auto mt-10 px-5 sm:px-10 relative'>
                <Slider ref={sliderRef} {...settings}>
                    {PremiumFinishesData.map((item, idx) => (
                        <div key={idx} className='px-3 h-full w-full'>
                            <Image src={item?.img} alt='feature' width={305} height={320} className='rounded-md w-full h-full' />
                            <h3 className='text-lg font-medium mt-2'>
                                {item?.name}
                            </h3>
                        </div>
                    ))}
                </Slider>
                {/* Custom Buttons */}
                <div className='flex items-center justify-center gap-10 '>
                    <button onClick={goPrev} className="text-white text-2xl flex items-center justify-center w-[42px] h-[43px] absolute top-1/2 -translate-y-1/2 left-6 bg-black/50 rounded-full scale-100 hover:scale-110 transition-all duration-100">
                        <FaChevronLeft />
                    </button>

                    <button onClick={goNext} className="text-white text-2xl flex items-center justify-center w-[42px] h-[43px] absolute top-1/2 -translate-y-1/2 right-6 bg-black/50 rounded-full scale-100 hover:scale-110 transition-all duration-100">
                        <FaChevronRight />
                    </button>
                </div>

            </div>
        </section >
    )
}

export default FinishingOptions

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