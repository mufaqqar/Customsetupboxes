"use client"
import { NavigationItem, Navlinks } from "@/data/NavLinks";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaSearch, FaBars, FaChevronDown, FaShoppingCart, FaUser } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import { MblMenu } from "./MblMenu";
import CartCount from "../Cart/CartCount";

const links: NavigationItem[] = Navlinks;

const Header = () => {
    const [mblMenu, setMblMenu] = useState(false);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const navRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setActiveMenu(null);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50 font-sans">
            {/* 1. Top Banner (Using primary color) */}
            <div className="bg-primary text-white text-center py-2 text-xs sm:text-sm font-medium">
                Save 50% on export or <span className="underline cursor-pointer hover:text-secondary transition-colors">super-express production</span> until 12/31.
            </div>

            {/* 2. Main Header Area (Logo, Search, Right Actions) */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-6">
                
                {/* Logo */}
                <div className="flex-shrink-0">
                    <Link href="/" className="inline-flex items-center gap-2" aria-label="Custom Setup Boxes home">
                        <Image src="/images/logonew.png" alt="Custom Setup Boxes" width={160} height={40} className="object-contain" priority />
                    </Link>
                </div>

                {/* Centered Search Bar */}
                <div className="hidden md:block flex-1 max-w-2xl relative">
                    <form className="relative flex items-center w-full h-11 border border-RC_border rounded-full overflow-hidden bg-white focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                        <input
                            id="search"
                            name="search"
                            type="search"
                            aria-label="Search products and categories"
                            placeholder="Search by product, categories..."
                            className="w-full outline-none text-sm text-desc placeholder:text-gray-400 px-5 bg-transparent h-full"
                        />
                        <button className="text-gray-500 px-5 h-full flex items-center hover:text-primary transition-colors">
                            <FaSearch size={18} />
                        </button>
                    </form>
                </div>

                             {/* Right Actions (Region, Login, Cart) */}
                <div className="hidden md:flex items-center gap-6 text-sm text-title font-medium">
                    {/* Region Switcher */}
                    <button className="flex items-center gap-2 hover:text-primary transition-colors group">
                        {/* Using FlagCDN for the UK flag. Replace src with your local file if preferred */}
                        <div className="relative w-5 h-4 overflow-hidden rounded-sm border border-RC_border flex-shrink-0">
                            <Image 
                                src="https://flagcdn.com/w40/gb.png" 
                                alt="UK Flag" 
                                fill 
                                className="object-cover"
                                sizes="20px"
                            />
                        </div>
                        <span className="hidden lg:inline">Region switcher flag</span>
                        <FaChevronDown size={10} className="group-hover:text-primary transition-colors" />
                    </button>

                    {/* Login */}
                    <Link href="/request-quote" className="flex items-center gap-2 hover:text-primary transition-colors">
                        <FaUser size={16} />
                        <span>Get a Quote</span>
                    </Link>

                    {/* Cart Icon */}
                    <Link href="/cart" aria-label="View cart" className="relative flex items-center justify-center w-10 h-10 border border-RC_border rounded-md hover:border-primary hover:text-primary transition-colors">
                        <FaShoppingCart size={18} />
                        <CartCount />
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex items-center md:hidden">
                    <button onClick={() => setMblMenu(!mblMenu)} className="text-title text-2xl p-2 hover:text-primary transition-colors">
                        {!mblMenu ? <FaBars /> : <MdClose />}
                    </button>
                </div>
            </div>

            {/* 3. Secondary Navigation Row (Category Links) */}
            <div className="hidden md:block border-t border-RC_border">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center h-12">
                        <ul ref={navRef} className="flex items-center gap-x-8 text-[13px] font-semibold text-title w-full">
                            
                            {/* "All the products" with divider line */}
                            <li className="pr-6 border-r border-RC_border">
                                <Link href="/products" className="hover:text-primary transition-colors">
                                    All the products
                                </Link>
                            </li>

                            {/* Render your Navlinks here */}
                            {links.map((item) => (
                                <li key={item.label} className="relative h-full flex items-center">
                                    {item.type === "link" && (
                                        <Link
                                            onMouseEnter={() => setActiveMenu(null)}
                                            href={item.slug || "#"}
                                            className="hover:text-primary transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    )}

                                    {item.type === "dropdown" && (
                                        <>
                                            <Link
                                                href={item.slug || "#"}
                                                onMouseEnter={() => setActiveMenu(item.label)}
                                                className="flex items-center gap-1 hover:text-primary transition-colors"
                                            >
                                                {item.label} <FaChevronDown size={10} />
                                            </Link>

                                            {activeMenu === item.label && (
                                                <div onMouseLeave={() => setActiveMenu(null)} className="absolute w-60 top-full bg-white shadow-xl border border-RC_border p-2 flex flex-col z-[999]">
                                                    {item.children?.map((child) => (
                                                        <Link
                                                            key={child.label}
                                                            href={child.slug}
                                                            className="flex items-center gap-2 hover:text-primary px-3 py-2 text-desc hover:bg-background rounded transition-colors"
                                                            onClick={() => setActiveMenu(null)}
                                                        >
                                                            {child.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    )}

                                    {item.type === "mega" && (
                                        <>
                                            <Link
                                                href={item.slug || "#"}
                                                onMouseEnter={() => setActiveMenu(item.label)}
                                                className="flex items-center gap-1 hover:text-primary transition-colors"
                                            >
                                                {item.label} <FaChevronDown size={10} />
                                            </Link>

                                            {activeMenu === item.label && (
                                                <div onMouseLeave={() => setActiveMenu(null)} className="absolute w-full top-full left-0 right-0 z-[999]">
                                                    <div className="w-[720px] bg-white shadow-xl p-5 border border-RC_border">
                                                        <div className="grid grid-cols-3 gap-3">
                                                            {item.children?.flatMap(group => group.items).map((i) => (
                                                                <Link
                                                                    key={i.label}
                                                                    href={i.slug}
                                                                    className="flex items-center gap-2 hover:text-primary hover:bg-background py-2 px-3 rounded group transition-colors"
                                                                    onClick={() => setActiveMenu(null)}
                                                                >
                                                                    <span className="w-6 h-6 flex items-center justify-center bg-background text-desc rounded text-xs font-bold group-hover:bg-primary group-hover:text-white transition-colors">
                                                                        {i.label[0]}
                                                                    </span>
                                                                    <span className="text-sm">{i.label}</span>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </li>
                            ))}

                            {/* Example of static links on the right */}
                            <li className="ml-auto">
                                <Link href="/industries" className="hover:text-primary transition-colors">Industries</Link>
                            </li>
                            <li>
                                <Link href="/about-us" className="hover:text-primary transition-colors">About Us</Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>

            {/* Mobile Search Bar */}
            <div className="md:hidden px-4 pb-4 bg-white">
                <form className="relative flex items-center w-full h-10 border border-RC_border rounded-full overflow-hidden bg-white focus-within:border-primary transition-all">
                    <input
                        placeholder="Search..."
                        className="w-full outline-none text-sm px-4 bg-transparent h-full text-desc"
                    />
                    <button className="text-gray-500 px-4 h-full hover:text-primary transition-colors">
                        <FaSearch size={16} />
                    </button>
                </form>
            </div>

            {mblMenu && <MblMenu setMblMenu={setMblMenu} />}
        </header>
    );
};

export default Header;