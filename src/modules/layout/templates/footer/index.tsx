"use client"

import { useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"
import { Plus, Minus, ChevronUp } from "lucide-react"

export default function Footer() {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({})

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const footerSections = [
    {
      title: "EDUCATION",
      links: [
        { name: "Diamond Guide", href: "/diamond-guide" },
        { name: "Metal Guide", href: "/metal-guide" },
        { name: "Ring Size Guide", href: "/ring-size-guide" },
        { name: "Jewellery Care", href: "/jewellery-care" },
        { name: "Hallmark", href: "/hallmark" },
        { name: "Wedding Ring Guide", href: "/wedding-ring-guide" },
      ],
    },
    {
      title: "CUSTOMER SERVICES",
      links: [
        { name: "Returns and Refund", href: "/returns-and-refund" },
        { name: "Life time Exchange", href: "/life-time-exchange" },
        { name: "Contact Us", href: "/contact-us" },
        { name: "Request A Brochure", href: "/request-a-brochure" },
        { name: "Free Insured Shipping", href: "/delivery-policy" },
        { name: "Certificate", href: "/certificate" },
      ],
    },
    {
      title: "SHOP ONLINE",
      links: [
        { name: "Men Engagement Ring", href: "/wedding-rings/men-plain-bands" },
        { name: "Diamond Rings", href: "/diamond-rings" },
      ],
    },
    {
      title: "EXPLORE",
      links: [
        { name: "Blog", href: "/blog" },
        { name: "Refer a Friend", href: "/refer-a-friend" },
        { name: "FAQs", href: "/faq" },
        { name: "Consult with an Expert", href: "/consult-with-expert" },
        { name: "Custom Made Product", href: "/bespoke" },
      ],
    },
  ]

  return (
    <footer className="border-t border-gray-200 w-full bg-[#FBF9F6] pt-12 md:pt-16 pb-8">
      <div className="content-container flex flex-col w-full">
       
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8 md:mb-16">
          {footerSections.map((section) => (
            <div key={section.title} className="border-b border-gray-200 md:border-none">
              <button
                onClick={() => toggleSection(section.title)}
                className="flex items-center justify-between w-full py-4 md:py-0 md:mb-6 group md:pointer-events-none md:cursor-default"
              >
                <span className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  {section.title}
                </span>
                <span className="md:hidden">
                  {openSections[section.title] ? (
                    <Minus size={16} className="text-gray-500" />
                  ) : (
                    <Plus size={16} className="text-gray-500" />
                  )}
                </span>
              </button>
              
              <ul className={`
                flex flex-col gap-y-3 text-sm text-gray-600 mb-6 md:mb-0
                ${openSections[section.title] ? "block" : "hidden md:flex"}
              `}>
                {section.links.map((link) => (
                  <li key={link.name}>
                    <LocalizedClientLink href={link.href} className="hover:text-gray-900 transition-colors">
                      {link.name}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

       
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end pt-10 md:pt-8 border-t border-gray-200 gap-y-10 md:gap-y-8">
         
          <div className="flex flex-col items-center md:items-start gap-y-3">
            <div className="flex flex-wrap justify-center md:justify-start gap-x-3 gap-y-2 text-[11px] md:text-[12px] text-gray-500 tracking-tight">
              <LocalizedClientLink href="/about-us" className="hover:text-gray-900">About Us</LocalizedClientLink>
              <span className="text-gray-300">|</span>
              <LocalizedClientLink href="/privacy-policy" className="hover:text-gray-900">Privacy Policy</LocalizedClientLink>
              <span className="text-gray-300">|</span>
              <LocalizedClientLink href="/cookies-policy" className="hover:text-gray-900">Cookies Policy</LocalizedClientLink>
              <span className="text-gray-300">|</span>
              <LocalizedClientLink href="/terms-conditions" className="hover:text-gray-900">Terms and Conditions</LocalizedClientLink>
              <span className="text-gray-300">|</span>
              <LocalizedClientLink href="/sitemap" className="hover:text-gray-900">Sitemap</LocalizedClientLink>
            </div>
            <p className="text-[11px] md:text-[12px] text-gray-500 mt-2">
              Aurum Jewels Pvt Ltd. © {new Date().getFullYear()} all right reserved
            </p>
          </div>

         
          <div className="flex flex-col md:flex-row items-center gap-6">
          
            <div className="flex items-center gap-2 md:gap-4 flex-nowrap justify-center md:justify-end">
              {[
                { src: "/homepage/make-in-india.png", alt: "Make in India", w: 60, containerW: "w-10 md:w-16" },
                { src: "/homepage/EGL_logo.png", alt: "EGL India", w: 50, containerW: "w-8 md:w-12" },
                { src: "/homepage/amex.svg", alt: "Amex", w: 40, containerW: "w-8 md:w-12" },
                { src: "/homepage/visa.svg", alt: "Visa", w: 50, containerW: "w-10 md:w-14" },
                { src: "/homepage/mastercard.svg", alt: "Mastercard", w: 40, containerW: "w-8 md:w-12" },
                { src: "/homepage/bhim-upi.svg", alt: "BHIM UPI", w: 50, containerW: "w-10 md:w-14" },
                { src: "/homepage/rupay.svg", alt: "RuPay", w: 60, containerW: "w-12 md:w-16" },
              ].map((icon) => (
                <div key={icon.alt} className={`h-5 md:h-8 ${icon.containerW} flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300`}>
                  <Image 
                    src={icon.src} 
                    alt={icon.alt} 
                    width={icon.w} 
                    height={32} 
                    className="max-h-full max-w-full object-contain" 
                  />
                </div>
              ))}
            </div>

            {/* Back to Top */}
            <button 
              onClick={scrollToTop}
              className="bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors"
              aria-label="Back to top"
            >
              <ChevronUp size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
