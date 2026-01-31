"use client"

import React, { useState } from "react"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

interface FAQSectionProps {
  data?: {
    heading?: string
    items?: FAQItem[]
  }
}

const FAQSection = ({ data }: FAQSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (!data || !data.items || data.items.length === 0) return null

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-12 md:py-20 bg-white border-t border-gray-100">
      <div className="content-container max-w-4xl mx-auto px-4">
        {data.heading && (
          <h2 className="text-2xl md:text-3xl font-serif text-center mb-10 md:mb-16 text-[#333333]">
            {data.heading}
          </h2>
        )}

        <div className="space-y-4">
          {data.items.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div 
                key={index} 
                className="border-b border-gray-200 last:border-0"
              >
                <button
                  onClick={() => toggleOpen(index)}
                  className="w-full flex justify-between items-center py-6 text-left group"
                >
                  <span className="text-lg md:text-xl font-serif text-[#333333] tracking-wide group-hover:text-gray-600 transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} 
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-height-[500px] pb-8 opacity-100" : "max-height-0 opacity-0"
                  }`}
                  style={{ maxHeight: isOpen ? "1000px" : "0" }}
                >
                  <p className="text-sm md:text-base leading-relaxed text-gray-500 font-light">
                    {item.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
