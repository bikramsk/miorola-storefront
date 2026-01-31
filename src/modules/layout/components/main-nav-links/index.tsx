"use client"

import { useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@medusajs/ui"
import MegaMenu from "./mega-menu"
import WeddingMegaMenu from "./wedding-mega-menu"

export default function MainNavLinks({ className }: { className?: string }) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  return (
    <div
      className={clx(
        "flex items-center gap-8 uppercase tracking-wide h-full",
        className
      )}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div 
        className="h-full flex items-center cursor-default"
        onMouseEnter={() => setActiveMenu("engagement")}
      >
        <LocalizedClientLink 
          href="/engagement-rings"
          className={clx(
            "transition-colors py-4 inline-block",
            activeMenu === "engagement" ? "text-black" : "hover:text-black"
          )}
        >
          Engagement Rings
        </LocalizedClientLink>
      </div>

      <div 
        className="h-full flex items-center cursor-default"
        onMouseEnter={() => setActiveMenu("wedding")}
      >
        <LocalizedClientLink 
          href="/wedding-rings"
          className={clx(
            "transition-colors py-4 inline-block",
            activeMenu === "wedding" ? "text-black" : "hover:text-black"
          )}
        >
          Wedding Rings
        </LocalizedClientLink>
      </div>

      <div className="h-full flex items-center" onMouseEnter={() => setActiveMenu(null)}>
        <LocalizedClientLink 
          href="/jewellery"
          className="hover:text-black transition-colors py-4"
        >
          Jewellery
        </LocalizedClientLink>
      </div>

      <div className="h-full flex items-center" onMouseEnter={() => setActiveMenu(null)}>
        <LocalizedClientLink 
          href="/gemstones-jewellery"
          className="hover:text-black transition-colors py-4"
        >
          Gemstones
        </LocalizedClientLink>
      </div>

      <div className="h-full flex items-center" onMouseEnter={() => setActiveMenu(null)}>
        <LocalizedClientLink 
          href="/collections/new-arrival"
          className="hover:text-black transition-colors py-4"
        >
          New Arrival
        </LocalizedClientLink>
      </div>

      <div className="h-full flex items-center" onMouseEnter={() => setActiveMenu(null)}>
        <LocalizedClientLink 
          href="/education"
          className="hover:text-black transition-colors py-4"
        >
          Education
        </LocalizedClientLink>
      </div>

      <MegaMenu isOpen={activeMenu === "engagement"} />
      <WeddingMegaMenu isOpen={activeMenu === "wedding"} />
    </div>
  )
}
