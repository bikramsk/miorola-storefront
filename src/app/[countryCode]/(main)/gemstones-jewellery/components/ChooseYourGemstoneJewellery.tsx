"use client"

import React, { useCallback } from "react"
import Image from "next/image"
import { urlFor } from "@lib/sanity-client"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button } from "@medusajs/ui"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const ChooseYourGemstoneJewellery = ({ data }: { data: any }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: false,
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
    <section className="py-8 md:py-10 bg-white">
      <div className="content-container">
        {heading && (
          <h2 className="text-2xl md:text-4xl font-serif text-center mb-10 md:mb-14 text-[#333333] px-4 leading-tight">
            {heading}
          </h2>
        )}

        {items && items.length > 0 && (
          <>
            
            <div className="hidden lg:flex flex-wrap justify-center gap-x-8 gap-y-12">
              {items.map((item: any, index: number) => (
                <div key={index} className="flex flex-col items-center text-center group w-full lg:w-[calc(25%-2rem)] max-w-[280px]">
                  <LocalizedClientLink href={item.slug} className="w-full">
                    <div className="relative w-full aspect-square overflow-hidden mb-6">
                      {item.image && (
                        <Image
                          src={urlFor(item.image).url()}
                          alt={item.title || "Gemstone Jewellery"}
                          fill
                          className="object-contain"
                        />
                      )}
                    </div>
                    {item.title && (
                      <h3 className="text-xl font-medium mb-3 text-gray-900 group-hover:underline decoration-1 underline-offset-4">
                        {item.title}
                      </h3>
                    )}
                  </LocalizedClientLink>
                  {item.description && (
                    <p className="text-sm text-gray-500 leading-relaxed mx-auto">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>

           
            <div className="lg:hidden relative">
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">
                  {items.map((item: any, index: number) => (
                    <div key={index} className="flex-[0_0_100%] min-w-0 px-4">
                      <div className="flex flex-col items-center text-center">
                        <LocalizedClientLink href={item.slug} className="w-full">
                          <div className="relative w-full aspect-square overflow-hidden mb-6">
                            {item.image && (
                              <Image
                                src={urlFor(item.image).url()}
                                alt={item.title || "Engagement Ring Style"}
                                fill
                                className="object-contain"
                              />
                            )}
                          </div>
                          {item.title && (
                            <h3 className="text-xl font-medium mb-3 text-gray-900">
                              {item.title}
                            </h3>
                          )}
                        </LocalizedClientLink>
                        {item.description && (
                          <p className="text-sm text-gray-500 leading-relaxed max-w-[280px] mx-auto">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
            
              <button
                className="absolute left-0 top-[40%] -translate-y-1/2 z-10 p-2"
                onClick={scrollPrev}
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6 text-gray-400" />
              </button>
              <button
                className="absolute right-0 top-[40%] -translate-y-1/2 z-10 p-2"
                onClick={scrollNext}
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6 text-gray-400" />
              </button>
            </div>
          </>
        )}

        {button && button.text && button.slug && (
          <div className="flex justify-center mt-8">
            <LocalizedClientLink href={button.slug}>
              <Button
                variant="secondary"
                className="px-4 py-2 md:px-8 md:py-3 text-xs md:text-sm rounded-none uppercase tracking-wide border border-gray-300 bg-transparent text-gray-900 hover:bg-[#FFEEC9] hover:text-black hover:border-black transition-all duration-300"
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

export default ChooseYourGemstoneJewellery

