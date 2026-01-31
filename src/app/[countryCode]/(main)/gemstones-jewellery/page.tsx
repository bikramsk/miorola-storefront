import { Metadata } from "next"
import Breadcrumb from "@modules/common/components/breadcrumb"
import Hero from "./components/Hero"
import ChooseYourGemstoneJewellery from "./components/ChooseYourGemstoneJewellery"
import BespokeSection from "./components/BespokeSection"
import ShopByMetal from "./components/ShopByMetal"
import ShopByPrice from "./components/ShopByPrice"
import DesignExplained from "./components/DesignExplained"
import BottomDescription from "./components/BottomDescription"
import FAQSection from "./components/FAQSection"
import Features from "@modules/home/components/features"
import { getGemstonesPage } from "@lib/sanity-queries"

export const metadata: Metadata = {
  title: "Gemstones | Miorola",
  description: "Discover our beautiful gemstone collection.",
  keywords: ["gemstones", "sapphire", "ruby", "emerald", "Miorola gemstones"]
}

export default async function GemstonesPage() {
  const data = await getGemstonesPage()

  return (
    <main>
      <div className="content-container">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Gemstones Jewellery" },
          ]}
          className="pl-0"
        />
      </div>
      <Hero data={data} />
      <ChooseYourGemstoneJewellery data={data?.chooseYourGemstones} />
      <BespokeSection data={data?.bespokeSection} />
      <ShopByMetal />
      <ShopByPrice data={data?.shopByPrice} />
      <DesignExplained data={data?.designExplained} />
       <Features />
      <BottomDescription data={data?.bottomDescription} />
      <FAQSection data={data?.faq} />
     
    </main>
  )
}
