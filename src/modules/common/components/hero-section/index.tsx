import React from "react"
import Image from "next/image"
import { urlFor } from "@lib/sanity-client"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button } from "@medusajs/ui"

type HeroSectionProps = {
  slide: {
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
}

const HeroSection = ({ slide }: HeroSectionProps) => {
  if (!slide) return null

  return (
    <div className="relative w-full">
      <div className="relative h-[350px] md:h-[400px] w-full">    
        <div className="hidden md:block absolute inset-0">
          {slide.desktopImage && (
            <Image
              src={urlFor(slide.desktopImage).url()}
              alt={slide.title || "Hero Image"}
              fill
              className="object-cover"
              priority
            />
          )}
        </div>

        <div className="block md:hidden absolute inset-0">
          {slide.mobileImage ? (
            <Image
              src={urlFor(slide.mobileImage).url()}
              alt={slide.title || "Hero Image"}
              fill
              className="object-cover"
              priority
            />
          ) : (
            slide.desktopImage && (
              <Image
                src={urlFor(slide.desktopImage).url()}
                alt={slide.title || "Hero Image"}
                fill
                className="object-cover"
                priority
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
              <p 
                className="text-lg md:text-2xl font-serif italic tracking-wider mb-2"
                style={{ color: '#986903ff' }}
              >
                {slide.subtitle}
              </p>
            )}
            {slide.title && (
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-avenir leading-tight font-semibold">
                {slide.title}
              </h1>
            )}
            {slide.description && (
              <p className="text-sm md:text-base max-w-lg mx-auto whitespace-pre-line leading-relaxed">
                {slide.description}
              </p>
            )}
            
            {slide.buttons && slide.buttons.length > 0 && (
              <div className={`flex flex-wrap gap-4 pt-4 ${
                slide.contentAlignment === "left"
                  ? "justify-start"
                  : slide.contentAlignment === "right"
                  ? "justify-end"
                  : "justify-center"
              }`}>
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
  )
}

export default HeroSection
