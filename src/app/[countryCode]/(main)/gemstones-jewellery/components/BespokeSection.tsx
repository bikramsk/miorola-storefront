import React from "react"
import Image from "next/image"
import { urlFor } from "@lib/sanity-client"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const BespokeSection = ({ data }: { data: any }) => {
  if (!data) return null

  const { image, mobileImage, topHeading, title, description, button } = data

  return (
    <section className="relative w-full overflow-hidden bg-white">
  
      <div className="relative w-full min-h-[300px] md:min-h-[350px] flex items-center">
        
      
        <div className="absolute inset-0 z-0">
          
          <div className="block md:hidden absolute inset-0">
            {mobileImage ? (
              <Image
                src={urlFor(mobileImage).url()}
                alt={title || "Bespoke Experience"}
                fill
                className="object-cover"
                priority
              />
            ) : (
              image && (
                <Image
                  src={urlFor(image).url()}
                  alt={title || "Bespoke Experience"}
                  fill
                  className="object-cover"
                  priority
                />
              )
            )}
          </div>

          <div className="hidden md:block absolute inset-0">
            {image && (
              <Image
                src={urlFor(image).url()}
                alt={title || "Bespoke Experience"}
                fill
                className="object-contain"
                priority
              />
            )}
          </div>
        </div>

    
        <div className="content-container relative z-10 w-full py-4 md:py-10 flex flex-col items-center md:items-start text-center md:text-center">
       
          {topHeading && (
            <p className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] mb-4 md:mb-10 text-black w-full text-center">
              {topHeading}
            </p>
          )}
          
        
          <div className="max-w-xl flex flex-col items-center md:items-center">
            {title && (
              <h2 className="text-md md:text-xl font-serif mb-4 text-[#333333] leading-tight">
                {title}
              </h2>
            )}

            {description && (
              <p className="text-[11px] md:text-[13px] text-gray-500 mb-2 leading-relaxed max-w-lg">
                {description}
              </p>
            )}

            {button && button.text && button.slug && (
              <LocalizedClientLink 
                href={button.slug}
                className="inline-block w-fit text-[10px] md:text-[12px] font-bold tracking-[0.15em] uppercase border-b border-black pb-0.5 hover:text-gray-600 hover:border-gray-600 transition-all"
              >
                {button.text}
              </LocalizedClientLink>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BespokeSection
