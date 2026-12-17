import Image from 'next/image'
import Link from 'next/link'
import { FaArrowRight, FaRegCheckCircle, FaRegGem, FaTruck } from 'react-icons/fa'

const Banner = () => {
    return (
        <section className='pb-8 pt-5 md:py-10 lg:py-16 bg-[linear-gradient(to_bottom,#f7f8fc_0%,#f7f8fc_60%,#e9ecf5_100%)]'>
            <div className='max-w-[1400px] mx-auto px-5 sm:px-10 flex md:flex-row flex-col gap-10 justify-between items-center'>

                {/* Left Content Section */}
                <div className='md:w-1/2 w-full'>
                    <p className='text-secondary font-semibold text-sm tracking-wide mb-2 uppercase'>
                        NEXT GENERATION PACKAGING
                    </p>

                    <h1 className='text-4xl md:text-5xl lg:text-[54px] font-bold text-primary leading-[1.1] mb-2'>
                        Custom Printed Boxes & <span className='text-secondary'>Packaging Solutions in USA</span>
                    </h1>

                    <p className='text-lg font-normal text-desc max-w-[90%] mb-8 mt-4'>
                        Custom Setup Boxes supplies custom-printed boxes and packaging for brands across the USA. From retail cartons to shipping mailers, we combine durable materials, considered finishing and reliable turnaround so your product looks right and travels safely.
                    </p>

                    {/* Buttons */}
                    <div className='flex flex-wrap gap-4 mb-10'>
                        <Link
                            href="/request-quote"
                            className='flex items-center gap-2 text-sm font-semibold uppercase text-white bg-primary hover:bg-secondary rounded-lg py-3 px-6 transform translate-y-0 hover:-translate-y-0.5 transition-all ease-in-out duration-300'
                        >
                            REQUEST A QUOTE <FaArrowRight />
                        </Link>
                        <Link
                            href="/products"
                            className='flex items-center justify-center text-sm font-semibold uppercase text-primary bg-white border-2 border-primary hover:bg-primary hover:text-white rounded-lg py-3 px-6 transform translate-y-0 hover:-translate-y-0.5 transition-all ease-in-out duration-300'
                        >
                           Explore Our Products
                        </Link>
                    </div>

                    {/* Features Bar */}
                    <div className='flex flex-wrap items-center gap-0 border border-primary rounded-lg bg-white overflow-hidden divide-x divide-primary'>
                        {/* Feature 1 */}
                        <div className='flex items-center gap-2 px-4 py-3 flex-1 min-w-[150px]'>
                            <FaRegCheckCircle className='text-primary text-xl shrink-0' />
                            <span className='text-sm font-medium text-primary'>Free Design Support</span>
                        </div>
                        {/* Feature 2 */}
                        <div className='flex items-center gap-2 px-4 py-3 flex-1 min-w-[150px]'>
                            <FaRegGem className='text-primary text-xl shrink-0' />
                            <span className='text-sm font-medium text-primary'>High Quality</span>
                        </div>
                        {/* Feature 3 */}
                        <div className='flex items-center gap-2 px-4 py-3 flex-1 min-w-[150px]'>
                            <FaTruck className='text-primary text-xl shrink-0' />
                            <span className='text-sm font-medium text-primary'>Fast Turnaround</span>
                        </div>
                    </div>
                </div>

                {/* Right Image Section */}
                <div className='md:w-1/2 w-full flex md:justify-end'>
                    <Image
                        src="/images/main-banner.png"
                        alt='Custom printed boxes and packaging by Custom Setup Boxes'
                        width={559}
                        height={333}
                        className='w-full h-auto object-contain'
                        priority
                    />
                </div>
            </div>
        </section>
    )
}

export default Banner