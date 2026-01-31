import { getHeroSection } from "@lib/sanity-queries"


const Newsletter = async () => {
  let data = null
  try {
    data = await getHeroSection()
  } catch (error) {
    console.error("Error fetching newsletter data:", error)
  }
  
  const section = data?.newsletterSection

  if (!section) return null


  return (
    <div className="bg-[#4D4D4D] text-white py-0 mt-10">
      <div className="content-container flex flex-col items-center text-center max-w-5xl mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-light tracking-[0.1em] uppercase my-8">
          {section.title}
        </h2>

        <div className="flex flex-col md:flex-row gap-4 w-full max-w-2xl mb-10">
          <input
            type="email"
            placeholder="Email Address..."
            className="flex-grow bg-white text-black px-4 py-3 text-sm focus:outline-none placeholder:text-gray-400"
          />
          <div className="flex gap-4">
            <button className="border border-white px-10 py-3 text-xs tracking-widest uppercase hover:bg-[#FFEEC9] hover:text-black transition-all duration-300 min-w-[120px]">
              MAN
            </button>
            <button className="border border-white px-10 py-3 text-xs tracking-widest uppercase hover:bg-[#FFEEC9] hover:text-black transition-all duration-300 min-w-[120px]">
              WOMAN
            </button>
          </div>
        </div>

        {section.disclaimer && (
          <p className="text-[10px] md:text-[11px] text-gray-300 leading-relaxed max-w-4xl mb-2">
            {section.disclaimer}
          </p>
        )}

    

       
      </div>
    </div>
  )
}

export default Newsletter
