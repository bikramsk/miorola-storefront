import React from "react"

const DesignExplained = ({ data }: { data: any }) => {
  if (!data) return null

  const { heading, items } = data

  return (
    <section className="py-16 md:py-24 bg-[#FAFAFA]">
      <div className="content-container">
        {heading && (
          <h2 className="text-2xl md:text-4xl font-serif text-center mb-10 md:mb-14 text-[#333333] px-4 leading-tight">
            {heading}
          </h2>
        )}

        {items && items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            {items.map((item: any, index: number) => (
              <div 
                key={index} 
                className="flex flex-col items-center text-center p-8 md:p-10 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 relative group"
              >
                {item.title && (
                  <h3 className="text-xl md:text-2xl font-serif mb-4 text-[#333333]">
                    {item.title}
                  </h3>
                )}
              
                <div className="w-10 h-0.5 bg-[#DBA36F] mb-6 opacity-60 group-hover:w-16 group-hover:opacity-100 transition-all duration-300"></div>
                
                {item.description && (
                  <p className="text-[13px] md:text-sm leading-7 text-gray-500 font-light">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default DesignExplained
