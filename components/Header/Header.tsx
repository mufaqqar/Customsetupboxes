"use client"
import { NavigationItem, Navlinks } from "@/data/NavLinks";
import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react";
import { FaBars, FaSearch, FaFacebookF, FaYoutube, FaPinterestP, FaInstagram, FaPhoneAlt, FaWhatsapp } from "react-icons/fa"
import { HiChevronDown } from "react-icons/hi"
import { MdClose } from "react-icons/md";
import { MblMenu } from "./MblMenu";
import { FaPhoneVolume } from "react-icons/fa6";
// import { IoLogoWhatsapp } from "react-icons/io";
import { BsCart } from "react-icons/bs";
import { IoMdMail } from "react-icons/io";

const links: NavigationItem[] = Navlinks;

const Header = () => {
    const [mblMenu, setMblMenu] = useState(false);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const navRef = useRef<HTMLUListElement>(null);
    const [isSticky, setIsSticky] = useState(false);
    const stickyNavRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setActiveMenu(null);
            }
        };

        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 150);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <header className="bg-white shadow sticky top-0 z-50">
            {/* Top Bar - Matches Image */}
            <div className="bg-primary text-white py-2 hidden md:block">
                <div className="container mx-auto px-5 sm:px-10 flex items-center justify-between">
                    {/* Social Icons */}
                    <div className="flex items-center gap-4">
                        <Link href="#" className="hover:text-gray-200 transition-colors"><FaFacebookF size={14} /></Link>
                        <Link href="#" className="hover:text-gray-200 transition-colors"><svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></Link>
                        <Link href="#" className="hover:text-gray-200 transition-colors"><FaYoutube size={16} /></Link>
                        <Link href="#" className="hover:text-gray-200 transition-colors"><FaPinterestP size={14} /></Link>
                        <Link href="#" className="hover:text-gray-200 transition-colors"><FaInstagram size={16} /></Link>
                    </div>

                    {/* Contact Info */}
                    <div className="flex items-center gap-4 text-sm font-medium">
                        <Link href="tel:9048999020" className="flex items-center gap-2 hover:text-gray-200 transition-colors">
                            <FaPhoneAlt size={12} /> Call Us : (904) 899-9020
                        </Link>
                        <span className="text-white/40">|</span>
                        <Link href="mailto:sales@customboxeslane.com" className="flex items-center gap-2 hover:text-gray-200 transition-colors">
                            <IoMdMail size={16} /> sales@customboxeslane.com
                        </Link>
                        <span className="text-white/40">|</span>
                        <Link href="https://wa.me/18005588047" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gray-200 transition-colors">
                            <FaWhatsapp size={16} />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mobile Top Bar */}
            <div className="md:hidden flex gap-2 items-center justify-center bg-primary">
                <Link href="tel:+15555550100" className="text-xs font-medium text-white px-3 py-2 rounded-lg flex justify-center items-center gap-1 transition-all duration-300 ease-in-out">
                    <FaPhoneVolume size={20} /> (555) 555-0100
                </Link>
                <Link href="https://wa.me/15555550100" target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-white px-3 py-2 rounded-lg flex justify-center items-center gap-1 transition-all duration-300 ease-in-out">
                    <IoLogoWhatsapp size={18} />  WhatsApp Us
                </Link>
            </div>

            {/* Middle Bar: Logo, Nav, Search */}
            <div className='container mx-auto px-5 sm:px-10 py-1 flex items-center justify-between border-b border-RC_border md:border-none'>
                {/* Logo */}
                <div className="flex-shrink-0">
                    <Link href="/" className="inline-flex">
                        {/* Adjusted width to match image proportions better */}
                        <Image src="/images/logoblack.png" alt="logo" width={200} height={61} className="md:w-[200px] w-[150px] md:h-auto object-contain" />
                    </Link>
                </div>
                {mblMenu && <MblMenu setMblMenu={setMblMenu} />}
                <div className="md:block hidden w-80 xl:w-125">
                    <form className="rounded-lg border border-RC_border bg-transparent flex items-center py-2.5 px-4 h-10">
                        <input
                            id="search"
                            name="search"
                            placeholder="Search Products..."
                            className="w-full outline-none traking-wider text-xs sm:text-sm h-full text-desc placeholder:text-desc" />
                        <button className="text-title/50">
                            <FaSearch />
                        </button>
                    </form>
                </div>
                <div className="flex items-center gap-3">
                    <Link href="tel:+15555550100" className="text-base font-medium text-primary hover:text-white px-3 py-2 rounded-lg hidden md:flex items-center gap-2 bg-transparent hover:bg-primary border-2 border-primary transition-all duration-300 ease-in-out">
                        <FaPhoneVolume size={22} /> (555) 555-0100
                    </Link>
                    <Link href="https://wa.me/15555550100" target="_blank" rel="noopener noreferrer" className="text-base font-medium text-white hover:text-RC_Green px-3 py-2 rounded-lg hidden md:flex items-center gap-2 bg-RC_Green hover:bg-transparent border-2 border-RC_Green transition-all duration-300 ease-in-out">
                        <IoLogoWhatsapp size={22} />  WhatsApp Us
                    </Link>
                    <button onClick={() => setMblMenu(!mblMenu)} className="text-primary text-2xl md:hidden flex items-center gap-5">
                        {!mblMenu ? <FaBars /> : <MdClose />}
                    </button>
                    <button className="text-2xl text-primary hover:text-prim_hovr relative cursor-pointer">
                        <Link href="/cart" aria-label="Cart" className="relative inline-flex">
                            <span className="text-xs inline-flex w-4.5 h-4.5 rounded-full bg-primary text-white text-center justify-center items-center absolute -right-2 -top-2">0</span>
                            <BsCart />
                        </Link>
                    </button>
                </div>
            </div>
            <div
                ref={stickyNavRef}
                className={`max-w-[1400px] mx-auto px-5 sm:px-10 md:flex hidden items-center justify-between bg-white py-2 border border-RC_border/50 rounded transition-all ease-in-out duration-300 ${isSticky
                    ? "fixed top-0 left-0 right-0 z-[1000] w-full shadow-md"
                    : "relative"
                    }`}
            >
                <nav>
                    <ul ref={navRef} className="flex md:flex-row gap-x-6 lg:gap-x-10 items-center justify-start">
                        {links.map((item) => (
                            <li key={item.label} className="relative">
                                {/* LINK */}
                                {item.type === "link" && (
                                    <Link
                                        onMouseEnter={() => setActiveMenu(null)}
                                        href={item.slug || "#"}
                                        className="text-[15px] font-bold text-title flex items-center gap-3 hover:text-primary duration-300"
                                    >
                                        {item.label}
                                    </Link>
                                )}

                                {/* DROPDOWN */}
                                {item.type === "dropdown" && (
                                    <>
                                        <Link
                                            href={item.slug || "#"}
                                            onMouseEnter={() => setActiveMenu(item.label)}
                                            className="text-[15px] font-bold text-title flex items-center gap-2 hover:text-primary duration-300"
                                        >
                                            {item.label} <HiChevronDown />
                                        </Link>

                                        {activeMenu === item.label && (
                                            <div onMouseLeave={() => setActiveMenu(null)} className="absolute w-60 top-full bg-white shadow-[0_10px_30px_0_rgba(0,0,0,0.15)] border border-RC_border/50 border-t-2 border-t-primary p-2.5 flex flex-col gap-1 divide-y divide-[#eee] z-[999] mt-4">
                                                {item.children?.map((child) => (
                                                    <Link
                                                        key={child.label}
                                                        href={child.slug}
                                                        className="flex items-center gap-x-2.5 hover:text-primary text-desc px-3.5 py-2.5 rounded-sm group"
                                                        onClick={() => setActiveMenu(null)}
                                                    >
                                                        <span className="text-[13px] font-bold text-desc capitalize group-hover:bg-primary group-hover:text-white w-7 h-7 rounded-md flex items-center justify-center bg-primary/10">
                                                            {child.label[0]}
                                                        </span>
                                                        <span className="text-xs sm:text-sm font-medium">{child.label}</span>
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                )}

                                {/* MEGA MENU */}
                                {item.type === "mega" && (
                                    <>
                                        <Link
                                            href={item.slug || "#"}
                                            onMouseEnter={() => setActiveMenu(item.label)}
                                            className="text-[15px] font-bold text-title flex items-center gap-2 hover:text-primary duration-300"
                                        >
                                            {item.label} <HiChevronDown />
                                        </Link>

                                        {activeMenu === item.label && (
                                            <div onMouseLeave={() => setActiveMenu(null)} className="absolute w-full top-full pt-4 left-0 right-0 z-[999]">
                                                <div className="w-[720px] bg-white shadow-[0_10px_30px_0_rgba(0,0,0,0.15)] p-5 border border-RC_border/50 border-t-2 border-t-primary bg-[radial-gradient(circle_at_top_left,rgba(55,56,130,0.05),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(55,56,130,0.05),transparent_50%)]">
                                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                                        {item.children?.flatMap(group => group.items).map((i) => (
                                                            <Link
                                                                key={i.label}
                                                                href={i.slug}
                                                                className="flex items-center gap-x-2.5 hover:text-primary text-desc bg-transparent hover:bg-primary/5 py-2 px-3 rounded-sm border-b border-[#eee] group"
                                                                onClick={() => setActiveMenu(null)}
                                                            >
                                                                <span className="text-[13px] font-bold text-desc capitalize group-hover:bg-primary group-hover:text-white w-7 h-7 rounded-md flex items-center justify-center bg-primary/10">
                                                                    {i.label[0]}
                                                                </span>
                                                                <span className="text-xs sm:text-sm font-medium">{i.label}</span>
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
                    </ul>
                </nav>

                {/* Search Bar - Right Aligned */}
                <div className="hidden md:block w-72 lg:w-72 relative">
                    <form className="rounded-full border border-gray-300 bg-transparent flex items-center h-10 overflow-hidden">
                        <input
                            id="search"
                            name="search"
                            placeholder="Search"
                            className="w-full outline-none tracking-wider text-sm h-full text-desc placeholder:text-gray-400 px-4" />
                        <button className="bg-transparent text-gray-500 px-4 border-l border-gray-300 h-full flex items-center hover:text-primary transition-colors">
                            <FaSearch />
                        </button>
                    </form>
                </div>

                {/* Mobile Icons */}
                <div className="flex items-center gap-3 md:hidden">
                    <button onClick={() => setMblMenu(!mblMenu)} className="text-primary text-2xl flex items-center gap-5">
                        {!mblMenu ? <FaBars /> : <MdClose />}
                    </button>
                </div>
            </div>

            {mblMenu && <MblMenu setMblMenu={setMblMenu} />}
        </header>
    )
}

export default Header