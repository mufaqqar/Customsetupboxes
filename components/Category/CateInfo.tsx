import Image from 'next/image'
import Link from 'next/link'

export default function CateInfo() {
    return (
        <section className="py-12 md:py-16">
            <div className="max-w-[1400px] px-5 sm:px-10 mx-auto grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px]">
                    <Image
                        src="/images/workbanner.png"
                        alt="Premium custom packaging boxes"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>
                <div className="flex flex-col">
                    <div className='scrollDiv overflow-y-auto px-[6px] h-[420px] md:h-[500px]'>
                        <div className='scrollContent'>
                            <h2 className='mb-3 text-2xl font-extrabold leading-tight text-primary md:text-[32px]'>
                                Wholesale Custom Boxes for Every Industry
                            </h2>
                            <p className='mb-3 text-sm leading-6 text-desc'>
                                The right box can influence how a shopper perceives a product long before it is opened. In crowded retail and e-commerce markets, custom packaging gives growing businesses a way to look established and keep products safe. Custom Setup Boxes supplies custom-printed boxes at wholesale prices to companies of all sizes across the USA, combining durable construction with finishes that reflect each brand identity.
                            </p>
                            <p className='mb-4 text-sm leading-6 text-desc'>
                                Whether you are launching a new line, selling handmade goods or sourcing packaging for a larger operation, we can supply volumes that suit your plan. Choose from retail display boxes, shipping cartons and luxury presentation packaging in a wide range of styles, sizes and finishes. Each option is designed to protect the product while creating a polished first impression.
                            </p>
                            <h2 className='mb-3 text-xl font-extrabold leading-tight text-primary md:text-2xl'>
                                Logo Printing and Finishing Options
                            </h2>
                            <p className='mb-4 text-sm leading-6 text-desc'>
                                A logo is one of the clearest signals of quality a customer sees. We print logos and artwork directly onto your chosen box, with finishing touches such as embossing, debossing, foil stamping, soft-touch lamination and die-cut windows available to add depth and texture. Wholesale runs keep pricing competitive and help maintain consistent branding across every unit.
                            </p>
                            <h2 className='mb-3 text-xl font-extrabold leading-tight text-primary md:text-2xl'>
                                Packaging That Supports Your Brand
                            </h2>
                            <p className='mb-4 text-sm leading-6 text-desc'>
                                Packaging is more than a protective layer; it shapes how customers experience a product. Strong, well-finished boxes can improve shelf appeal, make unboxing feel considered and encourage customers to return. Reliable construction also helps reduce damage and returns, which matters as a business grows.
                            </p>
                            <h2 className='mb-3 text-xl font-extrabold leading-tight text-primary md:text-2xl'>
                                Build More Value with Custom Setup Boxes
                            </h2>
                            <p className='mb-3 text-sm leading-6 text-desc'>
                                Our team helps you balance appearance, protection and cost so your packaging works hard for your brand. We can advise on box style, material, print and finishing based on how your product will be handled and sold. The result is packaging that looks professional and performs reliably in real-world use.
                            </p>
                            <ul className='space-y-2 text-sm text-desc'>
                                <li>
                                    <b className='text-primary'>Brand Recognition:</b> Printed logos, brand colours and custom graphics help shoppers recognise your product quickly.
                                </li>
                                <li>
                                    <b className='text-primary'>Product Protection:</b> Made-to-fit dimensions and suitable board grades reduce movement and transit damage.
                                </li>
                                <li>
                                    <Link href="/category/cosmetic-boxes" className='text-primary underline decoration-RC_Green underline-offset-2'>
                                        Cosmetic Packaging Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/mailer-boxes" className='text-primary underline decoration-RC_Green underline-offset-2'>
                                        Mailer Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/food-boxes" className='text-primary underline decoration-RC_Green underline-offset-2'>
                                        Food Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/soap-boxes" className='text-primary underline decoration-RC_Green underline-offset-2'>
                                        Soap Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/bakery-boxes" className='text-primary underline decoration-RC_Green underline-offset-2'>
                                        Bakery Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/apparel-boxes" className='text-primary underline decoration-RC_Green underline-offset-2'>
                                        Apparel Boxes
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
