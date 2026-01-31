"use client"

import React from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const ShopByPrice = ({ data }: { data: any }) => {
  if (!data) return null

  const { heading, items } = data

  return (
    <section className="py-12 md:py-16 bg-white border-t border-gray-100">
      <div className="content-container">
        {heading && (
          <h2 className="text-2xl md:text-4xl font-serif text-center mb-10 md:mb-14 text-[#333333] px-4 leading-tight">
            {heading}
          </h2>
        )}

        {items && items.length > 0 && (
          <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center gap-3 md:gap-6">
            {items.map((item: any, index: number) => {
            
              return (
                <LocalizedClientLink key={index} href={item.slug} className="w-full md:w-auto">
                  <div className="px-2 py-3 md:px-8 md:py-3 border border-gray-300 w-full md:min-w-[160px] text-center text-xs md:text-sm text-gray-600 hover:border-black hover:text-black transition-colors duration-300 flex items-center justify-center h-full">
                    {item.label}
                  </div>
                </LocalizedClientLink>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default ShopByPrice
