import { getHeroSection } from "@lib/sanity-queries"
import { urlFor } from "@lib/sanity-client"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const LabGrownSection = async () => {
  let data = null
  try {
    data = await getHeroSection()
  } catch (error) {
    console.error("Error fetching lab grown section data:", error)
  }
  
  const section = data?.labGrownSection

  if (!section) return null

  let href = section.button?.slug || "#"
  if (href !== "#" && !href.startsWith('/') && !href.startsWith('http') && !href.startsWith('tel:') && !href.startsWith('mailto:')) {
    href = `/${href}`
  }

  return (
    <div className="py-10 bg-white">
      <div className="content-container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        
        <div className="relative aspect-[16/9] md:aspect-[4/3] overflow-hidden bg-gray-100">
          {section.image && (
            <Image
              src={urlFor(section.image).url()}
              alt={section.title || "Lab Grown Diamonds"}
              fill
              className="object-cover"
            />
          )}
        </div>

       
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-futura uppercase mb-6 text-gray-800 leading-tight">
            {section.title}
          </h2>
          
          <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-8">
            {section.description}
          </p>

          {section.button?.text && (
           <LocalizedClientLink
    href={href}
    className="bg-black text-white border border-black 
               px-4 py-3 text-xs md:text-xs tracking-widest uppercase 
               transition-all duration-300 
               min-w-[180px] inline-flex items-center justify-center
               hover:bg-[#FFEEC9] hover:text-black hover:border-black"
  >
    {section.button.text}
  </LocalizedClientLink>
          )}
        </div>
      </div>
    </div>
  )
}

export default LabGrownSection
