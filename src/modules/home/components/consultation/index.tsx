import { getHeroSection } from "@lib/sanity-queries"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Consultation = async () => {
  let data = null
  try {
    data = await getHeroSection()
  } catch (error) {
    console.error("Error fetching consultation data:", error)
  }
  
  const consultation = data?.consultation

  if (!consultation) return null

  return (
    <div className="py-10 bg-[#F8F6F6]">
      <div className="content-container flex flex-col items-center text-center max-w-4xl mx-auto px-4">
        {consultation.title && (
          <h2 className="text-2xl md:text-3xl font-light tracking-widest uppercase mb-6 text-gray-800">
            {consultation.title}
          </h2>
        )}
        
        <div className="space-y-1 mb-8">
          {consultation.description && (
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              {consultation.description}
            </p>
          )}
          {consultation.subDescription && (
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              {consultation.subDescription}
            </p>
          )}
          {consultation.contactText && (
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              {consultation.contactText}
            </p>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-4 w-full">
          {consultation.buttons?.map((button: any, index: number) => {
            const isExternal = button.slug?.startsWith('http') || button.slug?.startsWith('tel:') || button.slug?.startsWith('mailto:')
            let href = button.slug || "#"
            if (!isExternal && href !== "#" && !href.startsWith('/')) {
              href = `/${href}`
            }

            const className = `px-8 py-3 text-xs md:text-sm tracking-widest uppercase transition-all duration-300 min-w-[180px] flex items-center justify-center ${
              button.variant === "solid" 
                ? "bg-black text-white border border-black hover:bg-[#FFEEC9] hover:text-black hover:border-black" 
                : "bg-white text-black border border-black hover:bg-black hover:text-white"
            }`

            if (isExternal) {
              return (
                <a
                  key={index}
                  href={href}
                  className={className}
                >
                  {button.text}
                </a>
              )
            }

            return (
              <LocalizedClientLink
                key={index}
                href={href}
                className={className}
              >
                {button.text}
              </LocalizedClientLink>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Consultation
