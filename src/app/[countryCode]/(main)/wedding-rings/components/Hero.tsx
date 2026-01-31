import React from "react"
import Image from "next/image"
import { urlFor } from "@lib/sanity-client"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button } from "@medusajs/ui"

const Hero = ({ data }: { data: any }) => {
  if (!data?.hero) {
    return null
  }

  const slide = data.hero

  return (
    <div className="relative w-full">
      <div className="relative h-[350px] md:h-[400px] w-full">    
     
        <div className="hidden md:block absolute inset-0">
          {slide.desktopImage && (
            <Image
              src={urlFor(slide.desktopImage).url()}
              alt="Engagement Rings"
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
              alt="Engagement Rings"
              fill
              className="object-cover"
              priority
            />
          ) : (
            slide.desktopImage && (
              <Image
                src={urlFor(slide.desktopImage).url()}
                alt="Engagement Rings"
                fill
                className="object-cover"
                priority
              />
            )
          )}
        </div>

       {/* className="absolute inset-0 flex flex-col justify-center px-6 md:px-20 items-center text-center" */}
        <div
          className="absolute inset-0 flex flex-col justify-end pb-6 md:justify-center px-6 md:px-20 items-center text-center md:pb-0"
        >
          <div className="max-w-2xl space-y-2 md:space-y-4 text-black">
            {slide.title && (
              <h1 className="text-3xl md:text-5xl font-serif italic leading-tight text-black">
                {slide.title}
              </h1>
            )}
            {slide.description && (
              <p className="text-sm md:text-base max-w-lg mx-auto whitespace-pre-line leading-relaxed text-black">
                {slide.description}
              </p>
            )}
            
            {slide.buttons && slide.buttons.length > 0 && (
              <div className="flex flex-wrap gap-4 pt-2 md:pt-4 justify-center">
                {slide.buttons.map((btn: any, idx: number) => (
                  <LocalizedClientLink key={idx} href={btn.slug}>
                    <Button
                      variant="secondary"
                      className="px-4 py-2 md:px-8 md:py-3 text-xs md:text-sm rounded-none uppercase tracking-wide border border-black bg-transparent text-black hover:bg-[#FFEEC9] hover:text-black transition-colors"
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

export default Hero
