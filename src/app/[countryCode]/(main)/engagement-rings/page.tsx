import { Metadata } from "next"
import Breadcrumb from "@modules/common/components/breadcrumb"
import Hero from "./components/Hero"
import ChooseYourEngagementRings from "./components/ChooseYourEngagementRings"
import BespokeSection from "./components/BespokeSection"
import ShopByMetal from "./components/ShopByMetal"
import ShopByPrice from "./components/ShopByPrice"
import DesignExplained from "./components/DesignExplained"
import BottomDescription from "./components/BottomDescription"
import FAQSection from "./components/FAQSection"
import Features from "@modules/home/components/features"
import { getEngagementRingsPage } from "@lib/sanity-queries"

export const metadata: Metadata = {
  title: "Engagement Rings | Miorola",
  description: "Discover our exquisite collection of engagement rings, from classic solitaires to modern designs.",
  keywords: [
    "engagement rings",
    "diamond rings",
    "wedding rings",
    "buy engagement rings online",
    "Miorola rings",
  ]
}

export default async function EngagementRingsPage() {
  const data = await getEngagementRingsPage()

  return (
    <main>
      <div className="content-container">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Engagement Rings" },
          ]}
          className="pl-0"
        />
      </div>
      <Hero data={data} />
      <ChooseYourEngagementRings data={data?.chooseYourEngagementRings} />
      <BespokeSection data={data?.bespokeSection} />
      <ShopByMetal />
      <ShopByPrice data={data?.shopByPrice} />
      <DesignExplained data={data?.designExplained} />
      <BottomDescription data={data?.bottomDescription} />
      <FAQSection data={data?.faq} />
      <Features />
    </main>
  )
}
