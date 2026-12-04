import Link from 'next/link'

const ScrollContent = () => {
    return (
        <section className='py-16'>
            <div className='max-w-[1400px] mx-auto px-5 sm:px-10'>
                <div className='bg-white md:py-10 md:px-8 px-4 py-5 rounded-[15px] shadow-[0_1px_20px_rgb(0,0,0,.09)]'>
                    <div className='scrollDiv overflow-y-auto px-[18px] h-[500px]'>
                        <div className='scrollContent'>
                            <h2 className=''>
                                Wholesale Custom Boxes for USA Brands
                            </h2>
                            <p className=''>
                                Packaging is often the first physical touchpoint a customer has with a product, so it needs to do more than keep items safe. Custom Setup Boxes helps brands across the USA turn plain cartons into memorable packaging with custom sizes, printed artwork and finishes that match their budget. Whether you need a few hundred mailers for a product launch or ongoing wholesale supply, our team builds each order around your product, timeline and brand guidelines.
                            </p>
                            <p>
                                From first-time sellers and home-based makers to established retailers, we supply packaging in quantities that make sense. Choose retail-ready display boxes, sturdy shipping cartons or premium rigid boxes, then select the board, print method and finish that fit your goals. Our range of styles, dimensions and coatings gives you room to create packaging that looks considered and protects your product in transit.
                            </p>
                            <h2 className=''>
                                Custom Logo Printing on Wholesale Boxes
                            </h2>
                            <p>
                                Your logo and artwork are central to the unboxing experience. We offer full-colour printing plus optional embossing, debossing, foil stamping, soft-touch lamination and die-cut windows to help your packaging stand out on a shelf or at a customer door. Bulk production keeps unit costs sensible, while consistent print quality helps every box reinforce the same brand message.
                            </p>
                            <h2>
                                Why Packaging Matters for Brand Protection
                            </h2>
                            <p>
                                Good packaging does two jobs at once: it safeguards the product and communicates what a brand stands for. Clear branding, thoughtful structure and a clean finish can build trust before a customer opens the box. When packaging looks and feels intentional, it supports repeat purchases and word-of-mouth recommendations.
                            </p>
                            <h2>
                                Get More From Your Packaging with Custom Setup Boxes
                            </h2>
                            <p>
                                Custom packaging supports recognition, product safety and perceived value. Every project we quote can be tailored around the way your product is stored, shipped, displayed and sold. Our team can help you compare materials, plan dielines and choose finishes that balance presentation with practical production.
                            </p>
                            <ul>
                                <li>
                                    <b>Brand Recognition:</b> Printed logos, brand colours and custom graphics help shoppers recognise your product quickly.
                                </li>
                                <li>
                                    <b>Product Protection:</b> Made-to-fit dimensions and suitable board grades reduce movement and transit damage.
                                </li>
                                <li>
                                    <Link href="/category/cosmetic-boxes">
                                        Cosmetic Packaging Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/mailer-boxes">
                                        Mailer Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/food-boxes">
                                        Food Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/soap-boxes">
                                        Soap Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/bakery-boxes">
                                        Bakery Boxes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/category/apparel-boxes">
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

export default ScrollContent