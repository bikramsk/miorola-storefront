import React from "react"

const BottomDescription = ({ data }: { data: string[] | undefined }) => {
  if (!data || data.length === 0) return null

  return (
    <section className="py-12 md:py-16 bg-white border-t border-gray-100">
      <div className="content-container max-w-5xl mx-auto px-4">
        <div className="flex flex-col gap-6 md:gap-8 text-center text-gray-500 font-light leading-relaxed text-sm md:text-base">
          {data.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BottomDescription
