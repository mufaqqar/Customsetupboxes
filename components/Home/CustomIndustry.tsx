import { BsBoxSeam } from 'react-icons/bs'
import { FaHeadphones } from 'react-icons/fa'
import { LuTag } from 'react-icons/lu'
import { MdOutlineTimer } from 'react-icons/md'
import { TbTruckDelivery } from 'react-icons/tb'

const CustomIndustry = () => {
    // We reordered the data array to match the image's visual flow (Design Support -> Low MOQ -> Pricing on top, Fast Turnaround -> Shipping on bottom)
    // while keeping your exact text and icons.
    const features = [
        {
            icon: <FaHeadphones className='text-4xl leading-none text-[#f4a261]' />, // Adjusted icon color slightly to match the orange/red tones of the image, but kept your specific icon
            bgColor: 'bg-[#fdf1e4]', // Soft orange background for icon wrapper
            title: 'Design Support',
            desc: 'Dielines and artwork checks from our team.',
        },
        {
            icon: <BsBoxSeam className='text-4xl leading-none text-[#e63946]' />,
            bgColor: 'bg-[#fce4e4]',
            title: 'Low MOQ',
            desc: 'Start small and reorder as you grow.',
        },
        {
            icon: <LuTag className='text-4xl leading-none text-[#f4a261]' />,
            bgColor: 'bg-[#fdf1e4]',
            title: 'Competitive Pricing',
            desc: 'Wholesale rates that scale with your order.',
        },
        {
            icon: <MdOutlineTimer className='text-4xl leading-none text-[#e63946]' />,
            bgColor: 'bg-[#fce4e4]',
            title: 'Fast Turnaround',
            desc: 'Production planned around your launch date.',
        },
        {
            icon: <TbTruckDelivery className='text-4xl leading-none text-[#f4a261]' />,
            bgColor: 'bg-[#fdf1e4]',
            title: 'Nationwide Shipping',
            desc: 'Delivered across the USA by trusted carriers.',
        },
    ];

    return (
        <section className='bg-background py-16'> {/* Added a background color to match the image's soft pink/peach tone */}
            <div className='max-w-[1200px] mx-auto px-5 sm:px-8'>
                
                {/* Heading Section */}
                <div className='text-center mb-12'>
                    <h2 className='text-3xl md:text-4xl font-extrabold text-black mb-4'>
                        Why 100+ Brands Choose Expert Custom Boxes
                    </h2>
                    <p className='text-base text-black/80 max-w-4xl mx-auto'>
                        Brands come back to us not just because the boxes look great, but because the whole process feels easy. From the first sample to bulk custom boxes wholesale, we make sure every step runs smooth. Here is what sets us apart.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className='flex flex-wrap justify-center gap-6'>
                    {features.map((feature, index) => (
                        <div 
                            key={index} 
                            // Top 3 items get 1/3 width, bottom 2 items get slightly wider width to match image layout
                            className={`bg-white rounded-xl p-8 flex flex-col items-center text-center shadow-sm hover:-translate-y-1 transition-all ease-in-out duration-300 
                                ${index < 3 ? 'w-full md:w-[calc(33.333%-1rem)]' : 'w-full md:w-[calc(40%-1rem)]'}`}
                        >
                            {/* Icon Wrapper */}
                            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 ${feature.bgColor}`}>
                                {feature.icon}
                            </div>
                            
                            {/* Text Content */}
                            <h4 className='text-xl font-bold text-black mb-3'>
                                {feature.title}
                            </h4>
                            <p className='text-sm text-black/70 leading-relaxed max-w-[250px]'>
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default CustomIndustry