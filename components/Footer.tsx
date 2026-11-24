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
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebookF,
    className: "bg-[#1877F2]",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: FaInstagram,
    className:
      "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600",
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/",
    icon: FaPinterestP,
    className: "bg-[#BD081C]",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: FaYoutube,
    className: "bg-[#FF0000]",
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white font-sans">
      {/* Main Container */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          
          {/* Column 1: Logo, Description, Socials */}
          <div className="flex flex-col gap-5">
            <Link href="/" aria-label="Home">
              <Image
                src="/images/whitelogo.png"
                alt="Ray Custom Boxes"
                width={250}
                height={90}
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

          {/* Contact details */}
          <div className="min-w-0 lg:pl-[30px]">
            <h3 className="mb-4 whitespace-nowrap text-[22px] font-bold leading-tight text-white sm:text-[23px]">
              Contact Details
            </h3>

            <ul className="space-y-[11px] text-[12px] leading-[18px] text-white">
              <li className="flex items-start gap-[9px]">
                <FaPhoneAlt className="mt-[2px] shrink-0 text-[14px] text-white" />
                <a
                  href="tel:+15555550100"
                  className="transition-colors hover:text-white/75"
                >
                  (555) 555-0100
                </a>
              </li>

              <li className="flex items-start gap-[9px]">
                <FaEnvelope className="mt-[2px] shrink-0 text-[14px] text-white" />
                <a
                  href="mailto:sales@raycustomboxes.com"
                  className="break-all transition-colors hover:text-white/75"
                >
                  sales@raycustomboxes.com
                </a>
              </li>

              <li className="flex items-start gap-[10px]">
                <FaMapMarkerAlt className="mt-[2px] shrink-0 text-base text-white" />
                <a
                  href="https://maps.google.com/?q=500+W+2nd+Street+Austin+TX+78701"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white/75"
                >
                  500 W 2nd Street
                  <br />
                  Austin, TX 78701 United
                  <br />
                  States
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-RC_border py-[15px] sm:flex-row sm:gap-4">
          <p className="text-center text-[12px] leading-5 text-white sm:text-left">
            All rights reserved Ray Custom Boxes © 2026
          </p>

      {/* Bottom Bar */}
      <div className="bg-black/20 py-4 text-center">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10 flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4">
            <p className="text-[13px] text-white/80">
              Copyright © 2026 raycustomboxes.com All rights reserved.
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