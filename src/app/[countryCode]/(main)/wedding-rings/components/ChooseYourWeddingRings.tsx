"use client"

import React, { useCallback } from "react"
import Image from "next/image"
import { urlFor } from "@lib/sanity-client"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button } from "@medusajs/ui"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const ChooseYourWeddingRings = ({ data }: { data: any }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: false,
    slidesToScroll: 1,
  })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  if (!data) return null

  const { heading, items, button } = data

  return (
    <section className="py-8 md:py-10 bg-white overflow-hidden">
      <div className="content-container">
        {heading && (
          <h2 className="text-2xl md:text-4xl font-serif text-center mb-10 md:mb-14 text-[#333333] px-4 leading-tight">
            {heading}
          </h2>
        )}

        {items && items.length > 0 && (
          <div className="relative group px-4 md:px-12">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex -ml-4">
                {items.map((item: any, index: number) => (
                  <div 
                    key={index} 
                    className="flex-[0_0_100%] min-w-0 pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_25%]"
                  >
                    <div className="flex flex-col items-center text-center">
                      <LocalizedClientLink href={item.slug} className="w-full group/item">
                        <div className="relative w-full aspect-square overflow-hidden mb-6 transition-transform">
                          {item.image && (
                            <Image
                              src={urlFor(item.image).url()}
                              alt={item.title || "Wedding Ring Style"}
                              fill
                              className="object-contain"
                            />
                          )}
                        </div>
                        {item.title && (
                          <h3 className="text-lg md:text-xl font-medium mb-3 text-gray-900 group-hover/item:underline decoration-1 underline-offset-4">
                            {item.title}
                          </h3>
                        )}
                      </LocalizedClientLink>
                      {item.description && (
                        <p className="text-xs md:text-sm text-gray-500 leading-relaxed max-w-[250px] mx-auto line-clamp-3">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Desktop & Mobile Navigation Arrows */}
            {items.length > 1 && (
              <>
                <button
                  className="absolute left-0 top-[35%] -translate-y-1/2 z-10 p-2 text-gray-400 hover:text-black transition-colors"
                  onClick={scrollPrev}
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
                </button>
                <button
                  className="absolute right-0 top-[35%] -translate-y-1/2 z-10 p-2 text-gray-400 hover:text-black transition-colors"
                  onClick={scrollNext}
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
                </button>
              </>
            )}
          </div>
        )}

        {button && button.text && button.slug && (
          <div className="flex justify-center mt-12">
            <LocalizedClientLink href={button.slug}>
              <Button
                variant="secondary"
                className="px-6 py-2 md:px-10 md:py-3 text-xs md:text-sm rounded-none uppercase tracking-widest border border-gray-300 bg-transparent text-gray-900 hover:bg-[#FFEEC9] hover:text-black hover:border-black transition-all duration-300 shadow-sm"
              >
                {button.text}
              </Button>
            </LocalizedClientLink>
          </div>
        )}
      </div>
    </section>
  )
}

export default ChooseYourWeddingRings
