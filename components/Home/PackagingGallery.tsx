import Image from "next/image";
import Link from "next/link";

const finishCards = [
    {
        src: "/images/gallery/1.jpg",
        alt: "Luxury navy blue printed packaging boxes",
        title: "Foil Stamping",
        desc: "Versatile printing technique to provide a metallic finish.",
    },
    {
        src: "/images/gallery/2.jpg",
        alt: "Premium blue product packaging",
        title: "Spot UV",
        desc: "A coating technique enhances the design and printing.",
    },
    {
        src: "/images/gallery/3.jpg",
        alt: "Skincare bottles and custom packaging",
        title: "Debossing",
        desc: "It offers a pressed and bored-down design impression.",
    },
    {
        src: "/images/gallery/4.jpg",
        alt: "Colorful custom printed food packaging",
        title: "Embossing",
        desc: "A lifted or raised design pattern is engraved on the surface.",
    },
    {
        src: "/images/gallery/5.jpg",
        alt: "Creative branded retail packaging boxes",
        title: "Holographic Foiling",
        desc: "An embossed pattern that refracts light form different angles.",
    },
    {
        src: "/images/gallery/6.jpg",
        alt: "Minimal cosmetic packaging design",
        title: "Soft Touch Lamination",
        desc: "It give your packaging a velvety like texture and increase the tactile appeal.",
    },
];

export default function PackagingGallery() {
    return (
        <section className="relative w-full bg-background mt-16">
            <div className="mx-auto max-w-[1400px] px-0 sm:px-10">
                <div className="grid lg:grid-cols-12 gap-0 md:bg-gradient-to-r bg-gradient-to-b from-charcoal from-40% to-background to-40%">
                    <div className="lg:col-span-4 p-8 md:p-12 flex flex-col justify-center relative z-10">
                        <h2 className="text-[40px] md:text-[56px] font-extrabold leading-tight text-secondary mb-4">
                            Custom  <br />
                            <span className="text-white">Setup Boxes</span>
                        </h2>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                            Finishing Assortments
                        </h3>
                        <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8">
                            We offer a variety of preference to make your packing look extraordinary
                        </p>

                        <Link
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary font-semibold hover:text-white transition-colors duration-300"
                        >
                            Follow Us On Instagram: @CustomSetupBoxes
                        </Link>
                    </div>



                    <div className="lg:col-span-8 p-6 md:p-10 flex items-center">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 w-full">

                            {finishCards.map((item, index) => (
                                <div key={index} className="nth-[2]:md:-mt-16 nth-[2]:md:mb-16 nth-[5]:md:-mt-16 nth-[5]:md:mb-16 bg-white flex flex-col shadow-sm border border-gray-200">


                                    <div className="relative w-full aspect-[4/3]">
                                        <Image
                                            src={item.src}
                                            alt={item.alt}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 30vw"
                                            className="object-cover"
                                        />
                                    </div>


                                    <div className="p-4 md:p-5 text-center flex-1 flex flex-col justify-start">
                                        <h4 className="text-base font-bold text-primary mb-2">
                                            {item.title}
                                        </h4>
                                        <p className="text-sm text-desc leading-snug">
                                            {item.desc}
                                        </p>
                                    </div>

                                </div>
                            ))}

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}