import Image from "next/image";
import Link from "next/link";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const informationLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Sitemap", href: "/sitemap.xml" },
];

const packagingProductsLinks = [
  { label: "All Products", href: "/products" },
  { label: "Mailer Boxes", href: "/category/mailer-boxes" },
  { label: "Corrugated Boxes", href: "/category/corrugated-boxes" },
  { label: "Rigid & Luxury Styles", href: "/category/shapes-styles" },
  { label: "Kraft Boxes", href: "/category/kraft-boxes" },
  { label: "Mylar Bags", href: "/category/mylar-bags" },
  { label: "Soap Boxes", href: "/category/soap-boxes" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white font-sans">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          <div className="flex flex-col gap-5">
            <Link href="/" aria-label="Custom Setup Boxes home">
              <Image
                src="/images/footerlogo.png"
                alt="Custom Setup Boxes"
                width={220}
                height={80}
                className="h-auto w-[220px] object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/90">
              Custom Setup Boxes is a custom packaging supplier helping brands across the USA with
              printed boxes, mailers, rigid packaging and more. We craft packaging in the right
              material, size, shape and finish for your product.
            </p>
          </div>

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

          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-4 text-sm text-white">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-RC_Green_hovr text-base" />
                <span>
                  500 W 2nd Street,
                  <br />
                  Austin, TX 78701, United States
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1 shrink-0 text-RC_Green_hovr" />
                <a href="tel:+15555550100" className="transition-colors hover:text-RC_Green_hovr">
                  (555) 555-0100
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1 shrink-0 text-RC_Green_hovr" />
                <a
                  href="mailto:sales@customsetupboxes.com"
                  className="break-all transition-colors hover:text-RC_Green_hovr"
                >
                  sales@customsetupboxes.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 py-6 flex flex-wrap justify-center items-center gap-8 md:gap-12">
          <Image
            src="/images/payment-img.webp"
            alt="Accepted payment methods"
            width={280}
            height={60}
            className="object-contain"
          />
          <Image
            src="/images/f-img-1.webp"
            alt="Trust and security badges"
            width={350}
            height={80}
            className="object-contain"
          />
        </div>
      </div>

      <div className="bg-black/20 py-4 text-center">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10 flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4">
          <p className="text-[13px] text-white/80">
            &copy; 2026 customsetupboxes.com. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
