import { getHeroSection } from "@lib/sanity-queries"
import { urlFor } from "@lib/sanity-client"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const CategoryGrid = async () => {
  const data = await getHeroSection()
  const items = data?.categoryGrid || []

  if (items.length === 0) return null

  const firstRow = items.slice(0, 3)
  const secondRow = items.slice(3, 7)

  return (
    <div className="py-12 content-container">
      <div className="flex flex-col gap-4">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {firstRow[0] && (
            <div className="md:col-span-1">
              <CategoryItem item={firstRow[0]} aspectClassName="aspect-[16/12] md:aspect-[16/13]" />
            </div>
          )}
          {firstRow[1] && (
            <div className="md:col-span-2">
              <CategoryItem item={firstRow[1]} aspectClassName="aspect-[16/10] md:aspect-[32/13]" />
            </div>
          )}
          {firstRow[2] && (
            <div className="md:col-span-1">
              <CategoryItem item={firstRow[2]} aspectClassName="aspect-[16/12] md:aspect-[16/13]" />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {secondRow.map((item: any, index: number) => (
            <CategoryItem key={index} item={item} aspectClassName="aspect-[16/12]" />
          ))}
        </div>
      </div>
    </div>
  )
}

const CategoryItem = ({ item, aspectClassName = "aspect-[16/10]" }: { item: any, aspectClassName?: string }) => {
  return (
    <LocalizedClientLink href={item.slug?.current ? `/${item.slug.current}` : "#"} className="group block w-full">
      <div className={`relative overflow-hidden w-full bg-gray-100 ${aspectClassName}`}>
        {item.image && (
          <Image
            src={urlFor(item.image).url()}
            alt={item.title || "Category"}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-x-0 bottom-0 pb-1 text-center">
          <h3 className="text-brown-500 text-xs md:text-xs uppercase inline-block border-b border-brown-500">
            {item.title}
          </h3>
        </div>
      </div>
    </LocalizedClientLink>
  )
}

export default CategoryGrid


