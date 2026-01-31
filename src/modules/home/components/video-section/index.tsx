import { getHeroSection } from "@lib/sanity-queries"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const VideoSection = async () => {
  let data = null
  try {
    data = await getHeroSection()
  } catch (error) {
    console.error("Error fetching video section data:", error)
  }
  
  const section = data?.videoSection

  if (!section) return null

  let href = section.button?.slug || "#"
  if (href !== "#" && !href.startsWith('/') && !href.startsWith('http') && !href.startsWith('tel:') && !href.startsWith('mailto:')) {
    href = `/${href}`
  }

  return (
    <div className="py-0 bg-[#FBF9F6]">
      <div className="content-container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
     
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto order-2 md:order-1">
          <h2 className="text-2xl md:text-3xl font-futura uppercase mb-6 text-gray-800 leading-tight">
            {section.title}
          </h2>
          
          <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-8">
            {section.description}
          </p>

          {section.button?.text && (
            <LocalizedClientLink
              href={href}
              className={`px-4 py-3 text-xs md:text-xs tracking-widest uppercase transition-all duration-300 min-w-[180px] flex items-center justify-center ${
                section.button.variant === "solid"
                  ? "bg-black text-white border border-black hover:bg-[#FFEEC9] hover:text-black hover:border-black"
                  : "bg-white text-black border border-black hover:bg-[#FFEEC9] hover:text-black hover:border-black"
              }`}
            >
              {section.button.text}
            </LocalizedClientLink>
          )}
        </div>

      
        <div className="relative overflow-hidden bg-gray-100 order-1 md:order-2">
          {section.videoUrl && (
            <video
              src={section.videoUrl}
              className="w-full h-full object-cover block"
              autoPlay
              loop
              muted
              playsInline
              controls
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default VideoSection
