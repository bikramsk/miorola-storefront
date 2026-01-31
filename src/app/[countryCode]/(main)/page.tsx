import { Metadata } from "next"

import Features from "@modules/home/components/features"
import CategoryGrid from "@modules/home/components/category-grid"
import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import Consultation from "@modules/home/components/consultation"
import LabGrownSection from "@modules/home/components/lab-grown-section"
import VideoSection from "@modules/home/components/video-section"
import Newsletter from "@modules/home/components/newsletter"
import SocialFollow from "@modules/home/components/social-follow"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Diamond and Gold Jewellery | Gemstone Jewelry | Miorola",
  description:
    "From daily wear, office wear to party wear, check out our diamond and gold earrings, pendants, and rings with a guarantee certificate. ✅ Life Time Exchange.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <Features />
      <CategoryGrid />
      <Consultation />
      <LabGrownSection />
      <VideoSection />
      <Newsletter />
      <SocialFollow />
      <div>
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
    </>
  )
}
