import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
  FaLinkedinIn,
  FaTiktok,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const informationLinks = [
  { label: "Privacy and Security", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "About Us", href: "/about-us" },
  { label: "Return Policy", href: "/refund-policy" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Sitemap", href: "/sitemap" },
  { label: "Case Studies", href: "/case-studies" },
];

const packagingProductsLinks = [
  { label: "Soap Boxes", href: "/products/soap-boxes" },
  { label: "Pillow Boxes", href: "/products/pillow-boxes" },
  { label: "Rigid Boxes", href: "/products/rigid-boxes" },
  { label: "Kraft Boxes", href: "/products/kraft-boxes" },
  { label: "Mylar Bags", href: "/products/mylar-bags" },
  { label: "Tuck Boxes", href: "/products/tuck-boxes" },
];

const socialLinks = [
  { label: "Facebook", href: "#", icon: FaFacebookF, bgColor: "bg-[#3b5998]" },
  { label: "X", href: "#", icon: FaXTwitter, bgColor: "bg-black" },
  { label: "Instagram", href: "#", icon: FaInstagram, bgColor: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600" },
  { label: "LinkedIn", href: "#", icon: FaLinkedinIn, bgColor: "bg-[#0077b5]" },
  { label: "YouTube", href: "#", icon: FaYoutube, bgColor: "bg-[#ff0000]" },
  { label: "Pinterest", href: "#", icon: FaPinterestP, bgColor: "bg-[#bd081c]" },
  { label: "TikTok", href: "#", icon: FaTiktok, bgColor: "bg-black" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white font-sans">
      {/* Main Container */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          
          {/* Column 1: Logo, Description, Socials */}
          <div className="flex flex-col gap-5">
            <Link href="/" aria-label="Home">
              <Image
                src="/images/footerlogo.png"
                alt="Custom Boxes Lane"
                width={220}
                height={80}
                priority
                className="h-auto w-[220px] object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/90">
              Custom Boxes Lane is a competent packaging and printing supplier. We are master in crafting customized packaging in any material, size, shape, style, printing, and finishes tailored to fit your brand.
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm text-white transition-transform duration-200 hover:-translate-y-1 ${social.bgColor}`}
                  >
                    <Icon />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Column 2: Packaging Products */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Packaging Products</h3>
            <ul className="space-y-3 text-sm">
              {packagingProductsLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-RC_Green_hovr">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Information */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Information</h3>
            <ul className="space-y-3 text-sm">
              {informationLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-RC_Green_hovr">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-4 text-sm text-white">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-RC_Green_hovr text-base" />
                <span>
                  Head Office : 16520 Westgrove Drive,<br />
                  Addison, TX 75001
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-RC_Green_hovr text-base" />
                <span>
                  4720 Salis Road, Jacksonville FL<br />
                  32256
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1 shrink-0 text-RC_Green_hovr" />
                <a href="tel:9048999020" className="transition-colors hover:text-RC_Green_hovr">
                  (904) 899-9020
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1 shrink-0 text-RC_Green_hovr" />
                <a href="mailto:sales@customboxeslane.com" className="break-all transition-colors hover:text-RC_Green_hovr">
                  sales@customboxeslane.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment & Trust Badges Strip */}
        <div className="border-t border-white/20 py-6 flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {/* Replace with your actual payment image */}
          <Image 
            src="/images/payment-img.webp" 
            alt="Payment Methods" 
            width={280} 
            height={60} 
            className="object-contain"
          />
          {/* Replace with your actual trust badge image */}
          <Image 
            src="/images/f-img-1.webp" 
            alt="Trust Badges" 
            width={350} 
            height={80} 
            className="object-contain"
          />
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-black/20 py-4 text-center">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10 flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4">
            <p className="text-[13px] text-white/80">
              Copyright © 2026 customsetupboxes.com All rights reserved.
            </p>
            {/* Optional DMCA Badge */}
            <div className="flex items-center gap-1 bg-white text-black px-2 py-0.5 rounded text-[10px] font-bold uppercase">
              <span className="text-[#008000]">DMCA</span> PROTECTED
            </div>
        </div>
      </div>
    </footer>
  );
}