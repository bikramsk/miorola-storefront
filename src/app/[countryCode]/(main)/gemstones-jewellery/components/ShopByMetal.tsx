"use client"

import React, { useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const METALS = [
  {
    name: "YELLOW GOLD",
    slug: "/engagement-rings/yellow-gold", 
    code: "YG",
    color: "#E6C200",
    borderColor: "#D4AF37",
    hoverBorderColor: "#EAC559"
  },
  {
    name: "WHITE GOLD",
    slug: "/engagement-rings/white-gold",
    code: "WG",
    color: "#A9A9A9", 
    borderColor: "#C0C0C0",
    hoverBorderColor: "#D9D9D9"
  },
  {
    name: "ROSE GOLD",
    slug: "/engagement-rings/rose-gold",
    code: "RG",
    color: "#B76E79", 
    borderColor: "#E6C200", 
    hoverBorderColor: "#FAD655"
  },
  {
    name: "PLATINUM",
    slug: "/engagement-rings/platinum",
    code: "PT",
    color: "#5C5C5C",
    borderColor: "#A9A9A9",
    hoverBorderColor: "#C4C4C4"
  }
]

const ShopByMetal = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="content-container">
        <h2 className="text-2xl md:text-4xl font-serif text-center mb-10 md:mb-14 text-[#333333] px-4 leading-tight">
          Browse Engagement Rings by metal type
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 justify-center items-center">
          {METALS.map((item, index) => (
            <LocalizedClientLink 
              key={index} 
              href={item.slug} 
              className="flex flex-col items-center group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div 
                className="relative w-16 h-16 md:w-20 md:h-20 rounded-full border-[3px] md:border-4 flex items-center justify-center mb-4 transition-all duration-300"
                style={{ borderColor: hoveredIndex === index ? item.hoverBorderColor : item.borderColor }}
              >
                <span 
                  className="font-serif text-lg md:text-xl font-medium"
                  style={{ color: item.borderColor }}
                >
                  {item.code}
                </span>
              </div>
              <span className="text-[10px] md:text-xs font-bold tracking-widest text-gray-500 uppercase transition-colors">
                {item.name}
              </span>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ShopByMetal
