"use client"

import React, { useCallback } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { urlFor } from "@lib/sanity-client"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button } from "@medusajs/ui"

type HeroSlide = {
  desktopImage: any
  mobileImage?: any
  title?: string
  subtitle?: string
  description?: string
  buttons?: {
    text: string
    slug: string
    variant: "primary" | "secondary" | "outline"
  }[]
  contentAlignment?: "left" | "center" | "right"
  textColor?: "black" | "white"
}

const HeroCarousel = ({ slides }: { slides: HeroSlide[] }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000 }),
  ])

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  if (!slides || slides.length === 0) return null

  return (
    <div className="relative group">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div className="relative flex-[0_0_100%] min-w-0" key={index}>
            
              <div className="relative h-[250px] md:h-[400px] w-full">
                {/* Desktop */}
                <div className="hidden md:block absolute inset-0">
                  {slide.desktopImage && (
                    <Image
                      src={urlFor(slide.desktopImage).url()}
                      alt={slide.title || "Hero Image"}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                  )}
                </div>
                {/* Mobile */}
                <div className="block md:hidden absolute inset-0">
                  {slide.mobileImage ? (
                    <Image
                      src={urlFor(slide.mobileImage).url()}
                      alt={slide.title || "Hero Image"}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                  ) : (
                     slide.desktopImage && (
                        <Image
                        src={urlFor(slide.desktopImage).url()}
                        alt={slide.title || "Hero Image"}
                        fill
                        className="object-cover"
                        priority={index === 0}
                        />
                     )
                  )}
                </div>

              
                <div
                  className={`absolute inset-0 flex flex-col justify-center px-6 md:px-20 ${
                    slide.contentAlignment === "left"
                      ? "items-start text-left"
                      : slide.contentAlignment === "right"
                      ? "items-end text-right"
                      : "items-center text-center"
                  }`}
                >
                  <div className={`max-w-2xl space-y-4 ${slide.textColor === 'white' ? 'text-white' : 'text-black'}`}>
                    {slide.subtitle && (
                      <p className="text-sm md:text-base font-medium tracking-wider ">
                        {slide.subtitle}
                      </p>
                    )}
                    {slide.title && (
                      <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif italic">
                        {slide.title}
                      </h1>
                    )}
                    {slide.description && (
                      <p className="text-sm md:text-sm max-w-lg mx-auto">
                        {slide.description}
                      </p>
                    )}
                    
                    {slide.buttons && slide.buttons.length > 0 && (
                      <div className="flex flex-wrap gap-4 pt-4 justify-center">
                        {slide.buttons.map((btn, idx) => (
                          <LocalizedClientLink key={idx} href={btn.slug}>
                            <Button
                              variant={btn.variant === "outline" ? "secondary" : "primary"}
                              className={`px-8 py-3 rounded-none uppercase tracking-wide ${
                                btn.variant === "outline" 
                                  ? "border border-current bg-transparent hover:bg-[#FFEEC9] hover:text-black" 
                                  : "bg-black text-white hover:bg-gray-800"
                              }`}
                            >
                              {btn.text}
                            </Button>
                          </LocalizedClientLink>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100"
        onClick={scrollPrev}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100"
        onClick={scrollNext}
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  )
}

export default HeroCarousel
